"use client";

import { getImageProps } from "next/image";
import { useEffect, useId, useRef } from "react";

// Outlines and shoulder pivots match the 1024 × 1536 puzzle-over-doll.png sprite.
const leftArm =
  "M 290 528 L 363 528 L 367 540 L 367 687 L 354 690 L 354 769 L 346 779 L 346 938 L 337 947 L 337 1000 L 331 1028 L 324 1048 L 229 1048 L 229 943 L 245 935 L 245 775 L 249 767 L 247 690 L 230 685 Z";
const rightArm =
  "M 734 528 L 661 528 L 657 540 L 657 687 L 670 690 L 670 769 L 678 779 L 678 938 L 687 947 L 687 1000 L 693 1028 L 700 1048 L 795 1048 L 795 943 L 779 935 L 779 775 L 775 767 L 777 690 L 794 685 Z";

export function DancingDoll({
  src,
  audioRef,
  audioSrc,
  beatMs = 571.5,
  offsetMs = 365,
  endMs = Infinity,
}) {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const id = useId();
  const { props: image } = getImageProps({
    src,
    alt: "Blocky doll with black pigtails and an orange dress",
    width: 160,
    height: 240,
  });

  useEffect(() => {
    const audio = audioRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!audio || !left?.animate || !right?.animate) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cycleMs = beatMs * 2;
    const duration = Number.isFinite(endMs)
      ? Math.max(1, endMs - offsetMs)
      : cycleMs;
    const poses = [{ angle: 0, offset: 0 }];
    for (let start = 0; start < duration; start += cycleMs) {
      const end = Math.min(start + cycleMs, duration);
      // Shorten the final sweep so both hands settle at the song's cutoff.
      poses.push(
        { angle: 90, offset: (start + end) / 2 / duration },
        { angle: 0, offset: end / duration },
      );
    }
    const timing = {
      duration,
      iterations: Number.isFinite(endMs) ? 1 : Infinity,
    };
    const animations = [
      left.animate(
        poses.map(({ angle, offset }) => ({
          transform: `rotate(${angle}deg)`,
          offset,
          easing: "cubic-bezier(0.37, 0, 0.63, 1)",
        })),
        { ...timing, id: "loss-doll-left-arm" },
      ),
      right.animate(
        poses.map(({ angle, offset }) => ({
          transform: `rotate(${-angle}deg)`,
          offset,
          easing: "cubic-bezier(0.37, 0, 0.63, 1)",
        })),
        { ...timing, id: "loss-doll-right-arm" },
      ),
    ];
    let buffering = audio.readyState < 2;

    function syncToAudio() {
      if (
        preference.matches ||
        document.hidden ||
        buffering ||
        audio.paused ||
        audio.ended ||
        audio.currentTime * 1000 >= endMs ||
        audio.muted ||
        audio.volume === 0
      ) {
        animations.forEach((animation) => animation.cancel());
        return;
      }
      animations.forEach((animation) => {
        animation.playbackRate = audio.playbackRate;
        if (animation.playState !== "running") animation.play();
        animation.currentTime = audio.currentTime * 1000 - offsetMs;
      });
    }

    function waitForAudio() {
      buffering = true;
      syncToAudio();
    }

    function resumeWithAudio() {
      buffering = false;
      syncToAudio();
    }

    const events = [
      "timeupdate",
      "pause",
      "ended",
      "volumechange",
      "ratechange",
    ];
    events.forEach((event) => audio.addEventListener(event, syncToAudio));
    audio.addEventListener("playing", resumeWithAudio);
    audio.addEventListener("seeked", resumeWithAudio);
    audio.addEventListener("seeking", waitForAudio);
    audio.addEventListener("waiting", waitForAudio);
    preference.addEventListener("change", syncToAudio);
    document.addEventListener("visibilitychange", syncToAudio);
    syncToAudio();

    return () => {
      animations.forEach((animation) => animation.cancel());
      events.forEach((event) => audio.removeEventListener(event, syncToAudio));
      audio.removeEventListener("playing", resumeWithAudio);
      audio.removeEventListener("seeked", resumeWithAudio);
      audio.removeEventListener("seeking", waitForAudio);
      audio.removeEventListener("waiting", waitForAudio);
      preference.removeEventListener("change", syncToAudio);
      document.removeEventListener("visibilitychange", syncToAudio);
    };
  }, [audioRef, audioSrc, beatMs, offsetMs, endMs]);

  return (
    <div className="relative mb-4 h-[220px] w-[220px] max-w-full">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[30%] h-2 w-[40%] rounded-[50%] bg-foreground opacity-10"
      />
      <svg
        viewBox="-220 0 1464 1536"
        role="img"
        aria-label={image.alt}
        className="loss-doll-motion relative h-full w-full overflow-visible"
      >
        <defs>
          <clipPath id={`${id}-left`}>
            <path d={leftArm} />
          </clipPath>
          <clipPath id={`${id}-right`}>
            <path d={rightArm} />
          </clipPath>
          <mask
            id={`${id}-body`}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1024"
            height="1536"
          >
            <rect width="1024" height="1536" fill="white" />
            <path d={leftArm} fill="black" stroke="black" strokeWidth="8" />
            <path d={rightArm} fill="black" stroke="black" strokeWidth="8" />
          </mask>
        </defs>
        <image
          href={image.src}
          width="1024"
          height="1536"
          mask={`url(#${id}-body)`}
        />
        <g ref={leftRef} style={{ transformOrigin: "350px 552px" }}>
          <image
            href={image.src}
            width="1024"
            height="1536"
            clipPath={`url(#${id}-left)`}
          />
        </g>
        <g ref={rightRef} style={{ transformOrigin: "674px 552px" }}>
          <image
            href={image.src}
            width="1024"
            height="1536"
            clipPath={`url(#${id}-right)`}
          />
        </g>
      </svg>
    </div>
  );
}
