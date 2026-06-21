"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import type { ReactNode } from "react";

interface ProductImageCarouselProps {
  images: string[];
  title: string;
  children?: ReactNode;
}

export function ProductImageCarousel({
  images,
  title,
  children,
}: ProductImageCarouselProps) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const count = images.length;

  const prev = useCallback(
    () => setActive((a) => (a - 1 + count) % count),
    [count]
  );
  const next = useCallback(() => setActive((a) => (a + 1) % count), [count]);

  // Keyboard nav + scroll lock when lightbox is open
  useEffect(() => {
    if (!lightbox) return;
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [lightbox, prev, next]);

  return (
    <>
      <div className="relative aspect-square rounded-lg bg-surface-raised lg:max-h-[75vh] lg:max-w-[75vh] lg:mx-auto">
        <div className="absolute inset-0 overflow-hidden rounded-lg">
          <div
            className="flex h-full transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${active * (100 / count)}%)`,
              width: `${count * 100}%`,
            }}
          >
            {images.map((src, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Enlarge image ${i + 1}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setLightbox(true)}
                className="group/slide relative h-full shrink-0 cursor-zoom-in focus-visible:outline-none"
                style={{ width: `${100 / count}%` }}
              >
                <Image
                  src={src}
                  alt={`${title} — image ${i + 1}`}
                  fill
                  className="object-cover"
                  priority={i === 0}
                  loading={i === 0 ? undefined : "lazy"}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover/slide:bg-black/15">
                  <span className="flex size-12 scale-75 items-center justify-center rounded-full bg-white/80 opacity-0 shadow-card backdrop-blur-sm transition-all duration-200 group-hover/slide:scale-100 group-hover/slide:opacity-100">
                    <svg
                      className="size-6 text-foreground"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-4.35-4.35"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11 8v6M8 11h6"
                      />
                    </svg>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 flex size-8 items-center justify-center rounded-full bg-surface/80 text-foreground shadow-card backdrop-blur-sm transition-colors hover:bg-surface"
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 flex size-8 items-center justify-center rounded-full bg-surface/80 text-foreground shadow-card backdrop-blur-sm transition-colors hover:bg-surface"
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {count > 1 && (
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1}`}
                className={[
                  "rounded-full transition-all duration-300 focus-visible:outline-none",
                  i === active
                    ? "h-2 w-5 bg-white"
                    : "size-2 bg-white/60 hover:bg-white/80",
                ].join(" ")}
              />
            ))}
          </div>
        )}

        {children}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — full size image`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div
            className="relative mx-4 flex w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[80vh] w-full">
              <Image
                src={images[active]}
                alt={`${title} — image ${active + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
            <p className="mt-3 text-sm text-white/50">
              {active + 1} / {count}
            </p>
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); prev(); }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); next(); }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {count > 1 && (
            <div
              className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Jump to image ${i + 1}`}
                  className={[
                    "relative size-12 overflow-hidden rounded-md border-2 transition-all duration-150",
                    i === active
                      ? "border-white scale-110"
                      : "border-white/30 opacity-60 hover:opacity-100",
                  ].join(" ")}
                >
                  <Image
                    src={src}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
