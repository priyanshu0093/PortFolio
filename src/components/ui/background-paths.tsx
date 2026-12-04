"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FloatingPathsProps {
  position: number;
  className?: string;
}

export function FloatingPaths({ position, className }: FloatingPathsProps) {
  // 14 opposing S-curve base ribbons; 6 alternating curves carry pure-CSS flow pulses
  const paths = React.useMemo(
    () =>
      Array.from({ length: 14 }, (_, idx) => {
        const k = idx * 1.4 - 9.1;
        const d =
          position >= 0
            ? `M -120 ${28 + k * 9.5} C 130 ${-24 + k * 11}, 330 ${256 + k * 10.5}, 820 ${208 + k * 9.5}`
            : `M 820 ${36 + k * 9.5} C 560 ${304 + k * 10.5}, 290 ${-16 + k * 11}, -120 ${236 + k * 9.5}`;
        return {
          id: idx,
          d,
          width: 0.5 + (idx % 4) * 0.15,
          baseOpacity: 0.08 + ((idx * 3) % 8) * 0.015,
          pulseOpacity: 0.36 + (idx % 4) * 0.08,
          duration: `${(5.4 + (idx % 5) * 0.9).toFixed(2)}s`,
          delay: `${(-(idx * 0.75 + (position < 0 ? 0.4 : 0))).toFixed(2)}s`,
          animatePulse: idx % 2 === 0 && idx < 12,
        };
      }),
    [position],
  );

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg
        className={cn("w-full h-full text-slate-950 dark:text-white", className)}
        viewBox="0 0 696 316"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <title>Background Paths</title>
        {/* Static base structure cached once cleanly without per-frame stroke repaint */}
        {paths.map((path) => (
          <path
            key={`base-${path.id}`}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={path.baseOpacity}
          />
        ))}
        {/* Lightweight native-CSS flowing beams (zero Framer Motion JS stroke loops) */}
        {paths
          .filter((p) => p.animatePulse)
          .map((path) => (
            <path
              key={`pulse-${path.id}`}
              d={path.d}
              pathLength={100}
              stroke="currentColor"
              strokeWidth={path.width + 0.3}
              strokeLinecap="round"
              strokeDasharray="32 105"
              className="animate-path-flow"
              style={
                {
                  "--path-duration": path.duration,
                  "--path-delay": path.delay,
                  "--pulse-opacity": String(path.pulseOpacity),
                } as React.CSSProperties
              }
            />
          ))}
      </svg>
    </div>
  );
}

export interface BackgroundPathsProps {
  title?: string;
  ctaText?: string;
  ctaHref?: string;
  /** When true, omits the default full-screen title/button so children sit over the animated paths. */
  backgroundOnly?: boolean;
  /** Tailwind color utility applied to the floating SVG strokes. */
  pathClassName?: string;
  className?: string;
  children?: React.ReactNode;
}

export function BackgroundPaths({
  title = "Background Paths",
  ctaText = "Discover Excellence",
  ctaHref = "#work",
  backgroundOnly = false,
  pathClassName,
  className,
  children,
}: BackgroundPathsProps) {
  const words = title.split(" ");
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  // Pause CSS beam animations completely whenever Contact/Footer is offscreen
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "150px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      data-paused={!inView}
      className={cn(
        "relative w-full overflow-x-clip",
        backgroundOnly
          ? "bg-transparent"
          : "min-h-screen flex items-center justify-center bg-white dark:bg-neutral-950",
        className,
      )}
    >
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none [contain:layout_paint_style]"
        aria-hidden="true"
      >
        <FloatingPaths position={1} className={pathClassName} />
        <FloatingPaths position={-1} className={pathClassName} />
        {backgroundOnly && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#08090A] to-transparent" />
        )}
      </div>

      {backgroundOnly ? (
        <div className="relative z-10">{children}</div>
      ) : (
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-8 tracking-tighter">
              {words.map((word, wordIndex) => (
                <span
                  key={wordIndex}
                  className="inline-block mr-4 last:mr-0"
                >
                  {word.split("").map((letter, letterIndex) => (
                    <motion.span
                      key={`${wordIndex}-${letterIndex}`}
                      initial={{ y: 60, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: wordIndex * 0.08 + letterIndex * 0.025,
                        type: "spring",
                        stiffness: 170,
                        damping: 25,
                      }}
                      className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 to-neutral-700/80 dark:from-white dark:to-white/80"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              ))}
            </h1>

            <div className="inline-block group relative bg-gradient-to-b from-black/10 to-white/10 dark:from-white/10 dark:to-black/10 p-px rounded-2xl backdrop-blur-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Button
                asChild
                variant="ghost"
                className="rounded-[1.15rem] px-8 py-6 text-lg font-semibold backdrop-blur-md bg-white/95 hover:bg-white/100 dark:bg-black/95 dark:hover:bg-black/100 text-black dark:text-white transition-all duration-300 group-hover:-translate-y-0.5 border border-black/10 dark:border-white/10 hover:shadow-md dark:hover:shadow-neutral-800/50"
              >
                <a href={ctaHref}>
                  <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                    {ctaText}
                  </span>
                  <span className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300">
                    →
                  </span>
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default BackgroundPaths;
