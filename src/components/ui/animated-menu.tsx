"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const MAX_STAGGER = 0.035;
const MAX_TOTAL_STAGGER = 0.36;

export interface TextRollProps {
  /** Text string whose characters split and roll vertically on hover. */
  children: string;
  className?: string;
  /** When true, characters stagger outward from the horizontal center. */
  center?: boolean;
  /** Optional external hover state (for parent card/row triggers); uses whileHover when omitted. */
  isHovered?: boolean;
}

/**
 * Per-character vertical roll animation safe for both single-word nav labels
 * and wrapped multi-word card headings without breaking mid-word or ghosting.
 */
const TextRoll: React.FC<TextRollProps> = ({
  children,
  className,
  center = false,
  isHovered,
}) => {
  const prefersReduced = useReducedMotion();
  const words = children.split(" ");
  const totalChars = children.length;
  const step = Math.min(MAX_STAGGER, MAX_TOTAL_STAGGER / Math.max(1, totalChars));

  let runningIdx = 0;

  return (
    <motion.span
      initial="initial"
      animate={
        isHovered !== undefined ? (isHovered ? "hovered" : "initial") : undefined
      }
      whileHover={isHovered === undefined ? "hovered" : undefined}
      className={cn(
        "relative inline-flex flex-wrap items-baseline gap-x-[0.27em] gap-y-1.5 leading-[1.06]",
        className,
      )}
    >
      <span className="sr-only">{children}</span>
      {words.map((word, wIdx) => {
        const wordStart = runningIdx;
        runningIdx += word.length + 1;

        return (
          <span
            key={wIdx}
            aria-hidden="true"
            className="inline-flex whitespace-nowrap leading-[1.06]"
          >
            {word.split("").map((char, cIdx) => {
              const i = wordStart + cIdx;
              const delay = prefersReduced
                ? 0
                : center
                  ? step * Math.abs(i - (totalChars - 1) / 2)
                  : step * i;

                return (
                  <span
                    key={cIdx}
                    className="relative inline-block overflow-hidden leading-[1.08] pb-[0.16em] -mb-[0.16em]"
                  >
                    <motion.span
                      variants={
                        prefersReduced
                          ? undefined
                          : {
                              initial: { y: "0%" },
                              hovered: { y: "-125%" },
                            }
                      }
                      transition={{ duration: 0.28, ease: "easeInOut", delay }}
                      className="inline-block leading-[1.08]"
                    >
                      {char}
                    </motion.span>
                    <motion.span
                      variants={
                        prefersReduced
                          ? undefined
                          : {
                              initial: { y: "125%" },
                              hovered: { y: "0%" },
                            }
                      }
                      transition={{ duration: 0.28, ease: "easeInOut", delay }}
                      className="absolute inset-0 inline-block leading-[1.08]"
                    >
                      {char}
                    </motion.span>
                  </span>
                );
            })}
          </span>
        );
      })}
    </motion.span>
  );
};

export { TextRoll, TextRoll as Component, cn };
export default TextRoll;
