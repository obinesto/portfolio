"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { getImageProps } from "next/image";
import {
  ArrowRight,
  Check,
  Clock3,
  Lightbulb,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  createRound,
  solveLights,
  transitionRound,
} from "@/lib/lights-out.mjs";
import { gameData } from "./data";
import { DancingDoll } from "./dancing-doll";

const tracks = [
  ...new Set([
    ...gameData.puzzles.map((puzzle) => puzzle.audio),
    gameData.lossAudio,
  ]),
].filter(Boolean);

export function Game() {
  const [round, dispatch] = useReducer(
    transitionRound,
    gameData.puzzles[0],
    createRound,
  );
  const [muted, setMuted] = useState(false);
  const [soundBlocked, setSoundBlocked] = useState(false);
  const [soundLoading, setSoundLoading] = useState(false);
  const [mediaWarm, setMediaWarm] = useState(false);
  const buttons = useRef([]);
  const audioRef = useRef(null);
  const consoleRef = useRef(null);
  const overRef = useRef(null);
  const solved = round.phase === "won";
  const lost = round.phase === "lost";
  const soundtrack = lost
    ? gameData.lossAudio
    : gameData.puzzles[round.index].audio;
  const nextTrack = gameData.puzzles[(round.index + 1) % gameData.puzzles.length].audio;
  const soundActive = round.phase === "playing" || lost;
  const warmTracks = mediaWarm
    ? [soundtrack, gameData.lossAudio, round.phase !== "ready" ? nextTrack : null]
    : [];
  const soundLabel = soundBlocked
    ? "Play sound"
    : muted
      ? "Unmute sound"
      : "Mute sound";
  const target = solveLights(round.initialBoard).length;
  const lit = Array.from({ length: 9 }, (_, index) =>
    Boolean(round.board & (1 << index)),
  );
  const time = `${Math.floor(round.remaining / 60)}:${String(round.remaining % 60).padStart(2, "0")}`;

  useEffect(() => {
    if (navigator.connection?.saveData || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setMediaWarm(true);
        const image = new window.Image();
        image.fetchPriority = "low";
        image.src = getImageProps({
          src: gameData.lossImage,
          alt: "",
          width: 160,
          height: 240,
        }).props.src;
        image.decode().catch(() => {
          // A failed warmup must not prevent gameplay or later image loading.
        });
        observer.disconnect();
      },
      { rootMargin: "900px" },
    );
    observer.observe(consoleRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (round.phase === "lost" && audio) {
      audio.volume = 0.2;
      if (!audio.muted) {
        audio
          .play()
          .then(() => {
            if (audioRef.current === audio) {
              setSoundBlocked(false);
              setSoundLoading(false);
            }
          })
          .catch((error) => {
            if (audioRef.current === audio && error.name !== "AbortError") {
              setSoundBlocked(true);
              setSoundLoading(false);
            }
          });
      }
      return () => {
        audio.pause();
        audio.currentTime = 0;
      };
    }
    if (round.phase !== "playing") {
      audio?.pause();
      if (audio) audio.currentTime = 0;
      return;
    }
    const tick = () => dispatch({ type: "tick", now: Date.now() });
    const timer = window.setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
      audio?.pause();
      if (audio) audio.currentTime = 0;
    };
  }, [round.phase, round.deadline, soundtrack]);

  useEffect(() => {
    if (
      round.phase === "lost" &&
      consoleRef.current?.contains(document.activeElement)
    ) {
      overRef.current?.focus({ preventScroll: true });
    }
  }, [round.phase]);

  function playSound() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.2;
    setSoundBlocked(false);
    setSoundLoading(true);
    audio
      .play()
      .then(() => {
        if (audioRef.current === audio) setSoundLoading(false);
      })
      .catch((error) => {
        if (audioRef.current === audio && error.name !== "AbortError") {
          setSoundBlocked(true);
          setSoundLoading(false);
        }
      });
  }

  function flip(index) {
    if (solved || lost) return;
    if (round.phase === "ready" && !muted) playSound();
    dispatch({ type: "move", index, now: Date.now() });
  }

  function toggleSound() {
    const nextMuted = soundBlocked ? false : !muted;
    setMuted(nextMuted);
    if (nextMuted) setSoundLoading(false);
    if (audioRef.current) audioRef.current.muted = nextMuted;
    if (!nextMuted && (round.phase === "playing" || round.phase === "lost")) {
      playSound();
    }
  }

  function restart(type, index) {
    dispatch({ type, index, puzzle: gameData.puzzles[index] });
    setSoundBlocked(false);
    setSoundLoading(false);
  }

  function moveFocus(event, index) {
    const directions = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -3,
      ArrowDown: 3,
    };
    if (!(event.key in directions)) return;
    event.preventDefault();
    buttons.current[(index + directions[event.key] + 9) % 9]?.focus();
  }

  return (
    <section
      className="game-section section-shell mx-auto pb-[90px]"
      aria-labelledby="game-title"
    >
      <div className="section-kicker flex justify-between gap-6 pt-7 text-muted">
        <span>A little intermission</span>
        <span className="max-[420px]:hidden">No downloads. Just a puzzle.</span>
      </div>
      <div className="mt-12 grid grid-cols-2 items-center gap-12 max-[800px]:grid-cols-1 max-[800px]:gap-8">
        <div className="game-copy max-w-[440px]">
          <h2 id="game-title" aria-label={`${gameData.title}...`}>
            <span aria-hidden="true">
              {gameData.title}..<span className="game-final-dot">.</span>
            </span>
          </h2>
          <p className="game-intro">{gameData.intro}</p>
          <h3 className="mb-3 mt-10 text-lg font-medium">{gameData.name}</h3>
          <p
            id="game-instructions"
            className="text-sm leading-[1.8] text-muted"
          >
            {gameData.instructions}
          </p>
          <p className="mt-[18px] text-[11px] leading-[1.8] text-muted">
            {gameData.keyboard}
          </p>
        </div>
        <div
          ref={consoleRef}
          className="game-console relative w-full max-w-[440px] justify-self-end border border-line bg-surface p-7 max-[800px]:justify-self-start max-[420px]:p-5"
        >
          {tracks.map((source) => (
            <audio
              key={source}
              ref={source === soundtrack ? audioRef : undefined}
              src={source}
              preload={
                warmTracks.includes(source) || (source === soundtrack && soundActive)
                  ? "auto"
                  : "none"
              }
              loop={source !== gameData.lossAudio}
              muted={muted}
              onPlaying={() => {
                if (source === soundtrack) {
                  setSoundLoading(false);
                  setSoundBlocked(false);
                }
              }}
              onWaiting={() => {
                if (source === soundtrack && soundActive && !muted) {
                  setSoundLoading(true);
                }
              }}
              onEnded={() => {
                if (source === soundtrack) setSoundLoading(false);
              }}
              onError={() => {
                if (source === soundtrack && soundActive && !muted) {
                  setSoundLoading(false);
                  setSoundBlocked(true);
                }
              }}
            />
          ))}
          {soundLoading && !muted && soundActive && (
            <span
              role="status"
              className="absolute bottom-2 left-0 right-0 text-center font-mono text-[10px] text-muted"
            >
              Loading sound…
            </span>
          )}
          <div
            className={lost ? "invisible" : undefined}
            aria-hidden={lost || undefined}
          >
            <div className="mb-3 flex items-center justify-between gap-4 font-mono text-[11px] text-muted">
              <span>Puzzle {String(round.index + 1).padStart(2, "0")}</span>
              {soundtrack && (
                <button
                  type="button"
                  className="game-action inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line"
                  onClick={toggleSound}
                  aria-label={soundLabel}
                  title={soundLabel}
                >
                  {muted || soundBlocked ? (
                    <VolumeX size={16} aria-hidden="true" />
                  ) : (
                    <Volume2 size={16} aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
            <div className="flex justify-between gap-6 pb-5 font-mono text-[11px] text-muted">
              <span>
                {round.moves}/{round.maxMoves} moves
              </span>
              <span
                className="inline-flex items-center gap-2"
                aria-label={`Time remaining: ${round.remaining} seconds`}
                aria-live="off"
              >
                <Clock3 size={14} aria-hidden="true" /> {time}
              </span>
            </div>
            <div
              className="game-board grid grid-cols-3 gap-2.5"
              role="group"
              aria-label="Lights out puzzle"
              aria-describedby="game-instructions"
            >
              {lit.map((on, index) => (
                <button
                  key={index}
                  ref={(element) => {
                    buttons.current[index] = element;
                  }}
                  type="button"
                  className={`game-tile relative grid aspect-square min-w-[44px] place-items-center rounded-lg border ${on ? "is-lit" : ""} ${round.hint === index ? "is-hinted" : ""}`}
                  aria-label={`Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}: ${on ? "on" : "off"}`}
                  aria-pressed={on}
                  aria-disabled={solved || lost}
                  onClick={() => flip(index)}
                  onKeyDown={(event) => moveFocus(event, index)}
                >
                  <span
                    className="game-light aspect-square w-[34%] rounded-full border border-line"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute bottom-[7px] right-[9px] font-mono text-[9px] text-muted"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                </button>
              ))}
            </div>
            <div
              className="flex min-h-[62px] items-center justify-between gap-4 py-[15px] font-mono text-[11px] max-[420px]:flex-wrap max-[420px]:gap-2"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="inline-flex items-center gap-2">
                {solved && <Check size={16} aria-hidden="true" />}
                {solved
                  ? `Lights out. Solved in ${round.moves} moves.`
                  : round.hint !== null
                    ? `Try square ${round.hint + 1}.`
                    : `${lit.filter(Boolean).length} lights on`}
              </span>
              {!solved && (
                <span className="whitespace-nowrap text-muted">
                  Aim for {target} moves
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5 font-mono text-[11px]">
              <button
                type="button"
                className="game-action inline-flex min-h-11 items-center gap-2"
                disabled={round.hintUsed || solved || lost}
                onClick={() => dispatch({ type: "hint", now: Date.now() })}
              >
                <Lightbulb size={15} aria-hidden="true" /> A hint
              </button>
              <button
                type="button"
                className="game-next inline-flex min-h-11 items-center gap-3"
                disabled={!solved}
                onClick={() =>
                  restart("next", (round.index + 1) % gameData.puzzles.length)
                }
              >
                {round.index === gameData.puzzles.length - 1 && solved
                  ? "Play again"
                  : "Next puzzle"}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
          {lost && (
            <div
              className="absolute inset-5 flex flex-col items-center justify-center text-center max-[420px]:inset-4"
              role="alert"
            >
              {soundtrack && (
                <button
                  type="button"
                  className="game-action absolute right-0 top-0 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line"
                  onClick={toggleSound}
                  aria-label={soundLabel}
                  title={soundLabel}
                >
                  {muted || soundBlocked ? (
                    <VolumeX size={16} aria-hidden="true" />
                  ) : (
                    <Volume2 size={16} aria-hidden="true" />
                  )}
                </button>
              )}
              <DancingDoll
                src={gameData.lossImage}
                audioRef={audioRef}
                audioSrc={soundtrack}
                beatMs={gameData.lossDance?.beatMs}
                offsetMs={gameData.lossDance?.offsetMs}
                endMs={gameData.lossDance?.endMs}
              />
              <h3
                ref={overRef}
                tabIndex={-1}
                className="text-[32px] font-medium tracking-[-0.05em]"
              >
                Puzzle Over
              </h3>
              <p className="mt-2 text-sm text-muted">
                {round.reason === "time" ? "Time’s up." : "Out of moves."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[11px]">
                {round.index > 0 && (
                  <button
                    type="button"
                    className="game-next inline-flex min-h-11 items-center gap-2"
                    onClick={() => restart("repeat", round.index)}
                  >
                    <RotateCcw size={15} aria-hidden="true" /> Repeat puzzle
                  </button>
                )}
                <button
                  type="button"
                  className="game-action inline-flex min-h-11 items-center gap-2"
                  onClick={() => restart("startOver", 0)}
                >
                  Start over <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
