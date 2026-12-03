/**
 * Project Deck. Adapted from Aakash Mehra's Scroll Stacking Cards.
 *
 * A scroll-dealt deck of project cards. Each card fills its frame edge to edge
 * with a clean overlaid content layer on top of the visual and a sculpted
 * bottom-right cutaway holding the visit action. Direct 1:1 scroll linking ensures
 * zero spring lag on fast desktop/mobile scrolls, keeping every card transition
 * crisp, immediate, and settled before leaving the section.
 */
"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Clock, Github, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export type Project = {
  name: string;
  /** One sentence or short overview shown over the card & for screen readers. */
  summary: string;
  url: string;
  /** Short address shown on the cutaway visit button when the real URL is long. */
  display?: string;
  /** Card background screenshot/artwork, ideally 16:9. */
  image: string;
  /** Highlight accent color used on the cutaway visit arrow and indicator. */
  accent: string;
  /** Optional index label, e.g. "HACK 01". */
  number?: string;
  /** Optional award/classification badge, e.g. "Finalist Project". */
  badge?: string;
  /** Optional sprint or timeline duration label, e.g. "48h Sprint". */
  duration?: string;
  /** Optional category/subtitle shown above the project name. */
  category?: string;
  /** Optional concise feature bullets displayed cleanly over the image. */
  highlights?: string[];
  /** Optional technology tags displayed cleanly over the image. */
  stack?: string[];
  /** Optional source repository link rendered in the card top bar. */
  githubUrl?: string;
};

/** Fallback sample projects so the deck renders cleanly with no props. */
export const DEFAULT_PROJECTS: Project[] = [
  {
    name: "A Una Milla",
    category: "Flight Rewards & Savings Optimizer",
    summary:
      "Compare cash fares against reward-point redemptions, surface points shortfalls, and save smart multi-city travel itineraries.",
    url: "https://hackathon-1-idea-2-priyanshu-kumawa.vercel.app/",
    display: "a-una-milla.vercel.app",
    image: "/images/projects/a-una-milla.jpg",
    accent: "#e97f61",
    number: "01",
    badge: "Finalist Project",
    duration: "48h Sprint",
    stack: ["React 19", "Node.js", "Express.js", "MongoDB"],
  },
  {
    name: "PlayMate",
    category: "Sports Matchmaking & Turf Booking",
    summary:
      "Connect players by sport and location while venue owners manage turf availability with real-time SSE slot updates.",
    url: "https://hackathon-2-play-mate-priyanshu-kum.vercel.app/",
    display: "playmate.vercel.app",
    image: "/images/projects/playmate.jpg",
    accent: "#d6c8b2",
    number: "02",
    badge: "Finalist Project",
    duration: "48h Sprint",
    stack: ["React", "Node.js", "PostgreSQL", "SSE"],
  },
];

export interface ScrollStackingCardsProps {
  /** Ordered array of project slides to deal in the deck. */
  projects?: Project[];
  /** Optional section header rendered inside the sticky viewport frame above the deck. */
  header?: ReactNode;
  /** Optional extra classes on the outer scroll section wrapper. */
  className?: string;
}

function formatDisplayHost(url: string, display?: string): string {
  if (display) return display;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

interface CardFaceProps {
  project: Project;
  index: number;
  total: number;
  dimOpacity?: MotionValue<number>;
}

/**
 * Shared visual card face: edge-to-edge image background, clean gradient scrim
 * with project content overlaid above it, and the bottom-right cutaway notch
 * holding the visit link.
 */
function CardFace({ project, index, total, dimOpacity }: CardFaceProps) {
  const displayHost = formatDisplayHost(project.url, project.display);
  const slideCode = String(index + 1).padStart(2, "0");
  const totalCode = String(total).padStart(2, "0");

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#2f2c29]/80 bg-[#0c1726] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]">
      {/* Edge-to-edge artwork pre-decoded synchronously to prevent mid-scroll frame hitches */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={`${project.name} — ${project.summary}`}
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
      />

      {/* Editorial scrims keeping image clear at top-right & text razor-sharp over image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A] via-[#08090A]/85 sm:via-[#08090A]/76 to-[#08090A]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090A]/94 via-[#08090A]/70 sm:via-[#08090A]/55 to-transparent"
      />

      {/* Overlaid Content Layer */}
      <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-7 lg:p-9">
        {/* Top Metadata Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {project.badge && (
              <span className="inline-flex items-center gap-1 rounded-full border border-coralRed/35 bg-[#08090A]/90 px-2.5 sm:px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-coralRed">
                <Trophy className="size-3 shrink-0" />
                <span>{project.badge}</span>
              </span>
            )}
            {project.duration && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#2f2c29] bg-[#08090A]/90 px-2.5 sm:px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-sand/85">
                <Clock className="size-3 shrink-0 text-sand/65" />
                <span>{project.duration}</span>
              </span>
            )}
            <span className="hidden sm:inline-flex rounded-full border border-[#2f2c29]/80 bg-[#08090A]/90 px-2.5 py-1 font-mono text-[11px] tracking-wider text-mutedBeige/80">
              {project.number ? `${project.number} · ` : ""}
              {slideCode}/{totalCode}
            </span>
          </div>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#2f2c29] bg-[#08090A]/90 px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-sand/90 transition-colors hover:border-coralRed/60 hover:text-coralRed"
            >
              <Github className="size-3.5" />
              <span>Source</span>
              <ArrowUpRight className="size-3" />
            </a>
          )}
        </div>

        {/* Bottom-Left Project Details (clears bottom-right cutaway notch at every width) */}
        <div className="mt-auto pb-[4.25rem] sm:pb-0 sm:max-w-[66%] lg:max-w-[62%]">
          {project.category && (
            <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-coralRed mb-1">
              {project.category}
            </p>
          )}

          <h3 className="font-accent text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.02] text-sand tracking-tight">
            {project.name}
          </h3>

          <p className="mt-2 text-xs sm:text-sm font-light leading-relaxed text-sand/88 max-w-xl">
            {project.summary}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="mt-2.5 sm:mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[11px] sm:text-xs font-light leading-snug text-sand/82"
                >
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {project.stack && project.stack.length > 0 && (
            <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#2f2c29]/90 bg-[#08090A]/85 px-2 py-0.5 font-mono text-[10px] sm:text-[11px] text-sand/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom-Right Cutaway Notch & Visit Button */}
      <div className="absolute bottom-0 right-0 z-20 rounded-tl-2xl sm:rounded-tl-3xl bg-[#08090A] pl-2.5 pt-2.5 sm:pl-3.5 sm:pt-3.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute -top-5 right-0 size-5 fill-[#08090A]"
        >
          <path d="M20 0v20H0c11.046 0 20-8.954 20-20Z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute bottom-0 -left-5 size-5 fill-[#08090A]"
        >
          <path d="M20 0v20H0c11.046 0 20-8.954 20-20Z" />
        </svg>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/visit flex items-center gap-3 rounded-xl sm:rounded-2xl border border-[#2f2c29] bg-[#142337]/30 px-3.5 py-2 sm:px-5 sm:py-2.5 transition-all duration-200 hover:border-coralRed/60 hover:bg-[#142337]/60"
        >
          <div className="text-left min-w-0">
            <span className="block font-accent text-base sm:text-xl leading-none text-sand">
              {project.name}
            </span>
            <span className="mt-1 block max-w-[140px] sm:max-w-[190px] truncate font-mono text-[10px] sm:text-[11px] text-mutedBeige/75">
              {displayHost}
            </span>
          </div>

          <span
            className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-full text-[#08090A] transition-transform duration-200 group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5"
            style={{ backgroundColor: project.accent }}
          >
            <ArrowUpRight className="size-4" />
          </span>
        </a>
      </div>

      {/* Depth Dimming Scrim (only active when covered by a newer card) */}
      {dimOpacity && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#08090A]"
        />
      )}
    </div>
  );
}

interface DeckMotionCardProps {
  project: Project;
  index: number;
  total: number;
  deckIndex: MotionValue<number>;
}

/**
 * Animated deck layer synced 1:1 to scroll position so fast scrolling never lags behind.
 */
function DeckMotionCard({
  project,
  index,
  total,
  deckIndex,
}: DeckMotionCardProps) {
  const delta = useTransform(deckIndex, (pos) => index - pos);

  const y = useTransform(delta, [-2, -1, 0, 1, 2], ["-7%", "-4.5%", "0%", "96%", "112%"]);
  const scale = useTransform(delta, [-2, -1, 0, 1, 2], [0.9, 0.945, 1, 0.96, 0.93]);
  const rotateX = useTransform(delta, [-2, -1, 0, 1, 2], [-4, -2, 0, 9, 12]);
  const opacity = useTransform(delta, [-2, -1, 0, 0.8, 0.99, 1.4], [0.65, 0.9, 1, 1, 0, 0]);
  const dimOpacity = useTransform(delta, [-2, -1, -0.06, 0, 1], [0.6, 0.42, 0, 0, 0]);
  const pointerEvents = useTransform(delta, (d) =>
    Math.abs(d) < 0.45 ? "auto" : "none",
  );

  return (
    <motion.div
      style={{
        y,
        scale,
        rotateX,
        opacity,
        pointerEvents,
        zIndex: index + 1,
        transformOrigin: "center bottom",
      }}
      className="group/card absolute inset-0 will-change-transform"
    >
      <CardFace
        project={project}
        index={index}
        total={total}
        dimOpacity={dimOpacity}
      />
    </motion.div>
  );
}

export function ScrollStackingCards({
  projects = DEFAULT_PROJECTS,
  header,
  className,
}: ScrollStackingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const count = projects.length;
  const maxIndex = Math.max(count - 1, 1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Direct 1:1 scroll progress: transitions smoothly over [0.02..0.58] and holds locked until release
  const deckIndex = useTransform(scrollYProgress, [0.02, 0.58, 1], [0, maxIndex, maxIndex]);
  const progressWidth = useTransform(
    scrollYProgress,
    [0.02, 0.58, 1],
    ["10%", "100%", "100%"],
  );

  useMotionValueEvent(deckIndex, "change", (latest) => {
    const rounded = Math.max(0, Math.min(count - 1, Math.round(latest)));
    setActiveIndex((prev) => (prev === rounded ? prev : rounded));
  });

  const scrollToSlide = (targetIdx: number) => {
    const el = containerRef.current;
    if (!el || count <= 1) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const travel = Math.max(el.offsetHeight - window.innerHeight, 0);
    const ratio = targetIdx === 0 ? 0 : 0.02 + (targetIdx / maxIndex) * 0.58;
    window.scrollTo({
      top: docTop + travel * ratio,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  if (count === 0) return null;

  // Still, sharp, straight deck under prefers-reduced-motion or for a single card
  if (prefersReduced || count === 1) {
    return (
      <MotionConfig reducedMotion="user">
        <div className={cn("site-container py-12 space-y-8", className)}>
          {header}
          {projects.map((project, index) => (
            <div
              key={project.name}
              className="group/card relative mx-auto h-[500px] w-full max-w-5xl sm:h-auto sm:aspect-[16/10] lg:aspect-[16/9]"
            >
              <CardFace project={project} index={index} total={count} />
            </div>
          ))}
        </div>
      </MotionConfig>
    );
  }

  // 158svh for 2 cards: deals Slide 2 cleanly across the first ~300px, then dwells cleanly before exiting
  const trackHeight = `${100 + (count - 1) * 58}svh`;

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={containerRef}
        style={{ height: trackHeight }}
        className={cn("relative w-full", className)}
      >
        <div className="sticky top-0 h-svh pt-14 sm:pt-16 pb-3 sm:pb-5 flex flex-col justify-center overflow-hidden">
          <div className="site-container flex h-full flex-col justify-center">
            {header && <div className="mb-3 sm:mb-5 shrink-0">{header}</div>}

            {/* 3D Perspective Stage */}
            <div className="flex flex-col items-center w-full">
              <div
                style={{ perspective: "1400px" }}
                className={cn(
                  "relative w-full max-w-5xl h-[495px] sm:h-auto sm:aspect-[16/10] lg:aspect-[16/9]",
                  header
                    ? "max-h-[calc(100svh-14.5rem)] sm:max-h-[calc(100svh-16rem)]"
                    : "max-h-[calc(100svh-10.5rem)]",
                )}
              >
                {projects.map((project, index) => (
                  <DeckMotionCard
                    key={project.name}
                    project={project}
                    index={index}
                    total={count}
                    deckIndex={deckIndex}
                  />
                ))}
              </div>

              {/* Clean Slide Progress & Quick Jump Controls */}
              <div className="mt-3 sm:mt-4 flex w-full max-w-5xl items-center justify-between gap-4 px-1">
                <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                  {projects.map((project, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={project.name}
                        type="button"
                        onClick={() => scrollToSlide(idx)}
                        className={cn(
                          "group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider transition-colors",
                          isActive
                            ? "text-sand font-semibold"
                            : "text-mutedBeige/60 hover:text-sand",
                        )}
                      >
                        <span
                          className={cn(
                            "inline-block size-2 rounded-full transition-transform",
                            isActive ? "scale-125" : "opacity-60 group-hover:scale-110",
                          )}
                          style={{ backgroundColor: project.accent }}
                        />
                        <span>
                          {String(idx + 1).padStart(2, "0")} · {project.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden sm:flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mutedBeige/60">
                    Scroll to deal
                  </span>
                  <div className="h-1 w-24 overflow-hidden rounded-full bg-[#2f2c29]/60">
                    <motion.div
                      style={{ width: progressWidth }}
                      className="h-full rounded-full bg-coralRed"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export { ScrollStackingCards as ProjectDeck };
export default ScrollStackingCards;
