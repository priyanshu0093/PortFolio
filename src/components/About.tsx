"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ABOUT_CONTENT, PERSONAL_INFO } from "@/data/portfolio";

interface AboutBlockData {
  index: string;
  tag: string;
  headlinePart1: string;
  headlinePart2: string;
  paragraphs: string[];
  meta: string;
}

const ABOUT_BLOCKS: AboutBlockData[] = [
  {
    index: "01",
    tag: "Identity",
    headlinePart1: ABOUT_CONTENT.headlinePart1,
    headlinePart2: ABOUT_CONTENT.headlinePart2,
    paragraphs: [ABOUT_CONTENT.introParagraph],
    meta: `${PERSONAL_INFO.fullName} · ${PERSONAL_INFO.role}`,
  },
  {
    index: "02",
    tag: "Philosophy",
    headlinePart1: ABOUT_CONTENT.subHeadlinePart1,
    headlinePart2: ABOUT_CONTENT.subHeadlinePart2,
    paragraphs: [
      ABOUT_CONTENT.philosophyParagraph1,
      ABOUT_CONTENT.philosophyParagraph2,
    ],
    meta: PERSONAL_INFO.location,
  },
];

const popupVariant = (delay: number, reduced: boolean | null): Variants =>
  reduced
    ? {
        hidden: { opacity: 1, y: 0, scale: 1 },
        show: { opacity: 1, y: 0, scale: 1 },
      }
    : {
        hidden: {
          opacity: 0,
          y: 32,
          scale: 0.93,
        },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            type: "spring",
            stiffness: 240,
            damping: 24,
            mass: 0.85,
            delay,
          },
        },
      };

export default function About() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#08090A] text-mutedBeige overflow-x-clip"
    >
      <div className="site-container">
        <div className="max-w-5xl mx-auto space-y-14 sm:space-y-20 lg:space-y-24">
          {ABOUT_BLOCKS.map((block) => (
            <div
              key={block.index}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center"
            >
              {/* Left: Statement Headline Popup */}
              <motion.div
                variants={popupVariant(0, reduced)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.15 }}
                className="lg:col-span-5"
              >
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-coralRed mb-2 sm:mb-3">
                  <span>{block.index}</span>
                  <span className="text-mutedBeige/40">/</span>
                  <span className="text-mutedBeige/75">{block.tag}</span>
                </div>

                <h2 className="font-accent text-4xl min-[380px]:text-5xl sm:text-6xl text-sand font-normal leading-[1.05] tracking-tight">
                  <span className="block">{block.headlinePart1}</span>
                  <span className="font-accent text-coralRed italic block mt-1 sm:mt-1.5">
                    {block.headlinePart2}
                  </span>
                </h2>
              </motion.div>

              {/* Right: Borderless Structured Popup Content */}
              <motion.div
                variants={popupVariant(0.06, reduced)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.15 }}
                className="lg:col-span-7 rounded-2xl bg-[#0e1520]/85 p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] space-y-4"
              >
                {block.paragraphs.map((paragraph, pIdx) => (
                  <motion.p
                    key={pIdx}
                    variants={popupVariant(0.12 + pIdx * 0.08, reduced)}
                    className="text-sm sm:text-base md:text-[17px] font-light leading-relaxed text-sand/90"
                  >
                    {paragraph}
                  </motion.p>
                ))}

                <motion.div
                  variants={popupVariant(0.24, reduced)}
                  className="pt-2 text-[11px] font-mono uppercase tracking-widest text-mutedBeige/65"
                >
                  {block.meta}
                </motion.div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
