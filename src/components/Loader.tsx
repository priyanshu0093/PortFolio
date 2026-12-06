"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete?: () => void;
}

// Tracks cold load / full browser reload while skipping internal Next.js <Link> hops
let hasPlayedSplash = false;

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(() => hasPlayedSplash);

  useEffect(() => {
    if (hasPlayedSplash) {
      onComplete?.();
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = prefersReduced ? 200 : 1650;
    const holdAtCompleteMs = prefersReduced ? 0 : 180;
    const startTime = performance.now();
    let animId = 0;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;

    const update = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - ratio, 2.2);
      const current = Math.floor(ease * 100);

      setProgress(current);

      if (ratio < 1) {
        animId = requestAnimationFrame(update);
      } else {
        setProgress(100);
        holdTimer = setTimeout(() => {
          hasPlayedSplash = true;
          setIsFinished(true);
          onComplete?.();
        }, holdAtCompleteMs);
      }
    };

    animId = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(animId);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          id="loading"
          role="status"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 overflow-hidden bg-[#08090A] pointer-events-none"
        >
          <div className="absolute inset-0 flex h-full w-full items-start justify-start px-6 pt-20 sm:px-10 sm:pt-32 lg:px-16 lg:pt-36">
            <div className="flex flex-col w-full max-w-xl">
              <p className="w-fit max-w-full text-left font-accent text-xl sm:text-2xl md:text-3xl text-sand font-normal leading-tight">
                <span className="invisible">Hello, I&apos;m</span>
                <span className="mt-2 block text-5xl min-[360px]:text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-normal leading-none tracking-normal text-sand">
                  Priyanshu
                </span>
              </p>

              <div className="mt-5 sm:mt-6 flex items-center gap-3 sm:gap-4 w-56 sm:w-80">
                <div className="relative h-[2px] flex-1 bg-mutedBeige/20 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-sand origin-left transition-transform duration-75 ease-out"
                    style={{
                      transform: `scaleX(${progress / 100})`,
                    }}
                  />
                </div>
                <span className="font-mono text-xs font-light tracking-widest text-mutedBeige/70 tabular-nums">
                  {progress}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
