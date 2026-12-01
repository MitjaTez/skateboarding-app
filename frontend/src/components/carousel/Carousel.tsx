"use client";

import { useEffect, useRef } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import type { Splide as SplideCore } from "@splidejs/splide";
import Zoom from "react-medium-image-zoom";
import "@splidejs/splide/dist/css/splide.min.css";
import "react-medium-image-zoom/dist/styles.css";

const NO_IMAGE = "/images/no-image.png";

interface SyncedCarouselProps {
  images: { url: string }[];
  alt?: string;
}

export const SyncedCarousel = ({
  images,
  alt = "Photo",
}: SyncedCarouselProps) => {
  const mainRef = useRef<{ splide: SplideCore } | null>(null);
  const thumbsRef = useRef<{ splide: SplideCore } | null>(null);

  useEffect(() => {
    if (mainRef.current?.splide && thumbsRef.current?.splide) {
      mainRef.current.splide.sync(thumbsRef.current.splide);
    }
  }, []);

  if (!images?.length) {
    return (
      <div className="flex h-48 items-center justify-center rounded-md bg-white/5 text-sm text-white/40">
        No photos yet
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Splide
        ref={mainRef}
        options={{
          type: "fade",
          pagination: false,
          arrows: images.length > 1,
          drag: true,
        }}
        aria-label={`${alt} photos`}
        className="w-full"
      >
        {images.map((image, i) => (
          <SplideSlide key={image.url || i}>
            <Zoom>
              <img
                src={image.url || NO_IMAGE}
                alt={`${alt} - photo ${i + 1}`}
                className="h-full max-h-[20rem] w-full rounded-md object-cover md:max-h-[30rem]"
                loading={i === 0 ? "eager" : "lazy"}
              />
            </Zoom>
          </SplideSlide>
        ))}
      </Splide>

      {images.length > 1 && (
        <Splide
          ref={thumbsRef}
          options={{
            rewind: true,
            fixedWidth: 100,
            fixedHeight: 55,
            isNavigation: true,
            gap: "1rem",
            focus: "center",
            pagination: false,
          }}
          aria-label={`${alt} thumbnails`}
          className="w-full"
        >
          {images.map((image, i) => (
            <SplideSlide
              key={image.url || i}
              className="opacity-50 transition-opacity [&.is-active]:opacity-100"
            >
              <img
                src={image.url || NO_IMAGE}
                alt={`${alt} - thumbnail ${i + 1}`}
                className="h-full w-full rounded-sm object-cover"
                loading="lazy"
              />
            </SplideSlide>
          ))}
        </Splide>
      )}
    </div>
  );
};
