"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import SkillLogo from "./SkillLogo";

const LEVEL_STYLES = {
  Experienced: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300",
  Familiar: "border-violet-400/25 bg-violet-400/10 text-violet-300",
  Learning: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
};

export default function SkillsCarousel({ items, activeCategory }) {
  const trackRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);

  // Duplicate items for seamless marquee looping when there are enough items
  const shouldLoop = items.length >= 4;
  const renderedItems = shouldLoop ? [...items, ...items] : items;

  // Reset scroll position when category filter changes
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [activeCategory]);

  // Smooth requestAnimationFrame marquee loop
  useEffect(() => {
    const el = trackRef.current;
    if (!el || !isPlaying || isInteracting || shouldReduceMotion || !shouldLoop) {
      return;
    }

    let rafId;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const step = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (el) {
        el.scrollLeft += speedPxPerSec * dt;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isInteracting, shouldReduceMotion, shouldLoop, activeCategory]);

  const scrollByAmount = useCallback((direction) => {
    const el = trackRef.current;
    if (!el) return;
    const stepSize = 260;
    el.scrollBy({
      left: direction === "next" ? stepSize : -stepSize,
      behavior: "smooth",
    });
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByAmount("next");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByAmount("prev");
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsInteracting(false);
        }
      }}
      onTouchStart={() => setIsInteracting(true)}
      onTouchEnd={() => setTimeout(() => setIsInteracting(false), 2000)}
    >
      {/* Carousel Controls Bar */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs text-zinc-500">
          {items.length} {items.length === 1 ? "technology" : "technologies"}{" "}
          {activeCategory !== "All" ? `in ${activeCategory}` : "across all domains"}
        </p>

        <div className="flex items-center gap-2">
          {shouldLoop && !shouldReduceMotion && (
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause skill carousel" : "Play skill carousel"}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-stone-100"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Play</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => scrollByAmount("prev")}
            aria-label="Scroll skills left"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-violet-400/50 hover:text-stone-50"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollByAmount("next")}
            aria-label="Scroll skills right"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-violet-400/50 hover:text-stone-50"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Edge Fade Masks */}
      <div className="relative">
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-8 bg-gradient-to-r from-[#09090b] to-transparent sm:w-14"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-8 bg-gradient-to-l from-[#09090b] to-transparent sm:w-14"
          aria-hidden="true"
        />

        {/* Scrollable Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Technical skills logo carousel. Use left and right arrow keys to scroll."
          onKeyDown={handleKeyDown}
          className="no-scrollbar flex gap-4 overflow-x-auto px-1 py-5 focus-visible:outline-2 focus-visible:outline-violet-500"
        >
          {renderedItems.map((skill, idx) => {
            const isDuplicate = shouldLoop && idx >= items.length;
            return (
              <div
                key={`${skill.name}-${idx}`}
                tabIndex={isDuplicate ? -1 : 0}
                aria-hidden={isDuplicate ? "true" : undefined}
                className="glow-skill-card group relative flex w-44 shrink-0 flex-col justify-between rounded-2xl border border-violet-400/20 bg-[#111115] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-[#15151b] focus-visible:border-cyan-400 focus-visible:outline-none sm:w-48"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] transition-transform duration-200 group-hover:scale-105 group-focus-visible:scale-105">
                    <SkillLogo iconKey={skill.iconKey} className="h-7 w-7" />
                  </div>
                  {skill.level && (
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[10px] font-medium",
                        LEVEL_STYLES[skill.level] || LEVEL_STYLES.Familiar
                      )}
                    >
                      {skill.level}
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  <p className="font-display text-sm font-semibold text-stone-100 transition-colors group-hover:text-white">
                    {skill.name}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-zinc-500">
                    {skill.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
