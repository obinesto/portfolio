"use client";
import Image, { getImageProps } from "next/image";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { CarouselWrapper } from "../ui/carousel-wrapper";
import { photos } from "./data";

const portraitSizes = "(max-width: 600px) 65vw, (max-width: 800px) 32vw, 360px";

export function CarouselPortrait() {
  const [readyPhotos, setReadyPhotos] = useState(null);

  useEffect(() => {
    let disposed = false;
    // Decode the responsive slide resources before allowing navigation/rotation.
    // Autoplay suspends naturally while only the first photo is available.
    Promise.all(photos.map(async (photo) => {
      const image = new window.Image();
      const { props } = getImageProps({
        src: photo.image,
        alt: photo.alt,
        fill: true,
        sizes: portraitSizes,
      });
      image.fetchPriority = photo === photos[0] ? "high" : "low";
      image.sizes = props.sizes;
      image.srcset = props.srcSet;
      image.src = props.src;
      try {
        await image.decode();
        return photo;
      } catch {
        return null;
      }
    })).then((loaded) => {
      if (!disposed) setReadyPhotos(loaded.filter(Boolean));
    });
    return () => {
      disposed = true;
    };
  }, []);

  return (
    <figure
      className="hero-portrait max-w-[360px] min-w-0 w-full"
      aria-busy={readyPhotos === null}
    >
      <div className="portrait-frame p-[9px] relative bg-paper">
        {readyPhotos?.length === 0 ? (
          <div className="grid aspect-[0.88] place-items-center p-6 text-center text-sm text-muted">
            Photos are temporarily unavailable.
          </div>
        ) : (
          <CarouselWrapper
            items={readyPhotos ?? photos.slice(0, 1)}
            keyExtractor={(photo) => photo.image.src}
            label="Portrait photographs"
            interval={6500}
            renderItem={(photo, index) => (
              <div className="relative aspect-[0.88] overflow-hidden">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  priority={index === 0}
                  sizes={portraitSizes}
                  style={{ objectPosition: photo.position }}
                />
              </div>
            )}
          />
        )}
        <span
          className="portrait-cross pointer-events-none absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 text-accent"
          aria-hidden="true"
        >
          <Plus size={80} strokeWidth={1.0} aria-hidden="true" />
        </span>
      </div>
      <figcaption>
        <span>Moments behind the code</span>
        <span>Nigeria · UTC +1</span>
      </figcaption>
    </figure>
  );
}
