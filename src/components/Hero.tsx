"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/constants";

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(next, 5500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, next]);

  return (
    <section
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
      aria-label="Welcome to Vlore Explorer — hero banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Slides ── */}
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={slide.image}
          className={`hero-slide ${i === current ? "active" : ""}`}
          aria-hidden={i !== current}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
            quality={85}
          />
        </div>
      ))}

      {/* ── Overlay gradient ── */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Live region announces slide changes */}
        <p className="sr-only" role="status" aria-live="polite">
          {`Slide ${current + 1} of ${HERO_SLIDES.length}: ${HERO_SLIDES[current].headline}`}
        </p>

        <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-secondary/90 text-white text-sm font-semibold tracking-wide uppercase">
          Vlorë, Albania
        </span>

        <h1
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
          style={{ fontFamily: "var(--font-display)", textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
        >
          {HERO_SLIDES[current].headline}
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          {HERO_SLIDES[current].subheadline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#tours"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-secondary text-white font-bold text-lg shadow-xl hover:bg-secondary-dark transition-all hover:scale-105 active:scale-100"
          >
            Explore Our Tours
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/15 backdrop-blur-sm text-white font-bold text-lg border-2 border-white/60 hover:bg-white/25 transition-all"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* ── Prev / Next buttons ── */}
      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* ── Dot indicators ── */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3"
        role="tablist"
        aria-label="Slide indicators"
      >
        {HERO_SLIDES.map((slide, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}: ${slide.headline}`}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-8 h-3 bg-secondary"
                : "w-3 h-3 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className="absolute bottom-8 right-8 text-white/70 text-sm flex flex-col items-center gap-1"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase rotate-90 origin-center">Scroll</span>
      </div>
    </section>
  );
}
