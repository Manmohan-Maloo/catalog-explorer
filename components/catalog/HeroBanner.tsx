"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

interface Slide {
  tag: string;
  headline: string;
  subline: string;
  cta: { label: string; href: string };
  gradient: string;
  decorColor: string;
}

function buildSlides(categoriesCount: number): Slide[] {
  return [
    {
      tag: "New Arrivals",
      headline: "Discover Amazing Products",
      subline: "Browse hundreds of items across all categories — curated, rated, and ready to ship.",
      cta: { label: "Shop Now", href: "/#products" },
      gradient: "linear-gradient(135deg, #2c1a0e 0%, #7c5535 100%)",
      decorColor: "rgba(255,255,255,0.08)",
    },
    {
      tag: `${categoriesCount} Categories`,
      headline: "Something for Everyone",
      subline: "From beauty to electronics — find exactly what you're looking for in our full catalog.",
      cta: { label: "Browse Categories", href: "/#browse" },
      gradient: "linear-gradient(135deg, #8b5e3c 0%, #c4a882 100%)",
      decorColor: "rgba(255,255,255,0.08)",
    },
    {
      tag: "Top Rated",
      headline: "Loved by Thousands",
      subline: "Shop our highest-rated products — only the best make it to the top of the list.",
      cta: { label: "See Best Sellers", href: "/?sortBy=rating-desc&minRating=4#products" },
      gradient: "linear-gradient(135deg, #5c3525 0%, #9c7555 100%)",
      decorColor: "rgba(255,255,255,0.08)",
    },
  ];
}

const INTERVAL = 5000;

interface HeroBannerProps {
  total: number;
  categoriesCount: number;
}

export function HeroBanner({ total, categoriesCount }: HeroBannerProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = buildSlides(categoriesCount).map((s, i) => ({
    ...s,
    subline:
      i === 0
        ? `Browse ${total}+ items across ${categoriesCount} categories — curated, rated, and ready to ship.`
        : i === 1
        ? `From beauty to electronics — find exactly what you're looking for across ${categoriesCount} categories.`
        : s.subline,
  }));

  const next = useCallback(
    () => setActive((a) => (a + 1) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="relative overflow-hidden rounded-lg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="relative flex w-full shrink-0 items-center overflow-hidden"
            style={{ background: slide.gradient, minHeight: "45vh" }}
            aria-hidden={i !== active}
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full"
              style={{ background: slide.decorColor }}
            />
            <div
              className="pointer-events-none absolute -bottom-20 right-24 size-56 rounded-full"
              style={{ background: slide.decorColor }}
            />
            <div
              className="pointer-events-none absolute right-8 top-8 size-32 rounded-full"
              style={{ background: slide.decorColor }}
            />

            <div className="relative z-10 flex w-full flex-col gap-3 px-6 py-8 sm:px-10 lg:max-w-2xl">
              <span className="w-fit rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-white">
                {slide.tag}
              </span>
              <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                {slide.headline}
              </h2>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                {slide.subline}
              </p>
              <Link
                href={slide.cta.href}
                className="mt-1 w-fit rounded-lg bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {slide.cta.label}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={[
              "rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
              i === active ? "w-5 h-2 bg-white" : "size-2 bg-white/50 hover:bg-white/75",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}
