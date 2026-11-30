"use client";

import { useRef } from "react";
import { Carousel } from "@obinesto/react-carousel";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export function CarouselWrapper({
  items,
  renderItem,
  keyExtractor,
  label,
  interval = 0,
  gap = 0,
  breakpoints,
}) {
  const apiRef = useRef(null);
  const resumeOnPointer = useRef(false);
  const pauseLabel = `Pause ${label}`;

  const navigation = (Icon) =>
    function NavigationControl(props) {
      return (
        <button
          {...props}
          onPointerDown={() => {
            const playback = apiRef.current?.getState().playback;
            resumeOnPointer.current =
              playback === "playing" || playback === "suspended";
          }}
          onClick={(event) => {
            props.onClick(event);
            // Preserve running autoplay after pointer navigation; keyboard focus
            // and an explicit pause still require Play to restart it.
            if (event.detail > 0 && resumeOnPointer.current) apiRef.current?.play();
            resumeOnPointer.current = false;
          }}
        >
          <Icon size={18} aria-hidden="true" />
        </button>
      );
    };

  return (
    <Carousel
      apiRef={apiRef}
      items={items}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      aria-label={label}
      loop="continuous"
      gap={gap}
      breakpoints={breakpoints}
      autoplay={interval > 0 ? { interval } : false}
      className="portfolio-carousel"
      viewportClassName="portfolio-carousel-track"
      slideClassName="min-w-0"
      controlClassName="portfolio-carousel-button"
      labels={{ play: `Play ${label}`, pause: pauseLabel }}
      controls={{
        previous: navigation(ChevronLeft),
        next: navigation(ChevronRight),
        playback: (props) => {
          const playing = props["aria-label"] === pauseLabel;
          const Icon = playing ? Pause : Play;
          return (
            <button
              {...props}
              className="rc-control rc-playback carousel-playback inline-flex items-center gap-2 text-xs text-muted disabled:opacity-50"
            >
              <Icon size={14} aria-hidden="true" />
              {props.disabled ? "Autoplay off" : playing ? "Pause" : "Play"}
            </button>
          );
        },
      }}
    />
  );
}
