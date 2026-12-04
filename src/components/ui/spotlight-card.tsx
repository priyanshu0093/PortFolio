"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type GlowColor = "blue" | "purple" | "green" | "red" | "orange" | "coral";

export interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: GlowColor;
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  /** When true, omits preset fixed dimensions so grid/className sizing applies. */
  customSize?: boolean;
}

const glowColorMap: Record<GlowColor, { base: number; spread: number }> = {
  blue: { base: 215, spread: 60 },
  purple: { base: 275, spread: 80 },
  green: { base: 145, spread: 50 },
  red: { base: 0, spread: 40 },
  orange: { base: 18, spread: 26 },
  coral: { base: 14, spread: 22 },
};

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
};

type GlowEntry = {
  el: HTMLElement;
};

// Shared module-level rAF pointer tracker (desktop fine pointers only; zero mobile scroll cost)
const activeCards = new Set<GlowEntry>();
let pointerAttached = false;
let lastPointerX = -9999;
let lastPointerY = -9999;
let glowRaf = 0;

function updateAllCards() {
  glowRaf = 0;
  const vw = window.innerWidth || 1;
  const vh = window.innerHeight || 1;

  activeCards.forEach(({ el }) => {
    const rect = el.getBoundingClientRect();
    const x = lastPointerX - rect.left;
    const y = lastPointerY - rect.top;

    // Activate radial glow softly when pointer comes within ~180px of the card
    const nearX = lastPointerX >= rect.left - 180 && lastPointerX <= rect.right + 180;
    const nearY = lastPointerY >= rect.top - 180 && lastPointerY <= rect.bottom + 180;
    const isNear = nearX && nearY;

    el.style.setProperty("--x", x.toFixed(1));
    el.style.setProperty("--y", y.toFixed(1));
    el.style.setProperty("--xp", (lastPointerX / vw).toFixed(3));
    el.style.setProperty("--yp", (lastPointerY / vh).toFixed(3));
    el.style.setProperty("--bg-spot-opacity", isNear ? "0.11" : "0");
    el.style.setProperty("--border-spot-opacity", isNear ? "0.95" : "0");
    el.style.setProperty("--border-light-opacity", isNear ? "0.5" : "0");
  });
}

function onGlobalPointerMove(e: PointerEvent) {
  if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  if (!glowRaf) {
    glowRaf = requestAnimationFrame(updateAllCards);
  }
}

function clearAllCards() {
  activeCards.forEach(({ el }) => {
    el.style.setProperty("--bg-spot-opacity", "0");
    el.style.setProperty("--border-spot-opacity", "0");
    el.style.setProperty("--border-light-opacity", "0");
  });
}

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "coral",
  size = "md",
  width,
  height,
  customSize = false,
  style,
  ...props
}) => {
  const cardRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = cardRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    const entry: GlowEntry = { el };
    activeCards.add(entry);

    if (!pointerAttached) {
      pointerAttached = true;
      window.addEventListener("pointermove", onGlobalPointerMove, {
        passive: true,
      });
      document.addEventListener("pointerleave", clearAllCards);
    }

    return () => {
      activeCards.delete(entry);
      if (activeCards.size === 0 && pointerAttached) {
        pointerAttached = false;
        window.removeEventListener("pointermove", onGlobalPointerMove);
        document.removeEventListener("pointerleave", clearAllCards);
        if (glowRaf) {
          cancelAnimationFrame(glowRaf);
          glowRaf = 0;
        }
      }
    };
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  const inlineStyles: React.CSSProperties & Record<string, string | number> = {
    "--base": base,
    "--spread": spread,
    "--radius": "20",
    "--border": "1.5",
    "--size": "240",
    "--bg-spot-opacity": "0",
    "--border-spot-opacity": "0",
    "--border-light-opacity": "0",
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, -999) * 1px)
      calc(var(--y, -999) * 1px),
      hsl(var(--hue, 16) 85% 65% / var(--bg-spot-opacity, 0)), transparent 100%
    )`,
    ...(width !== undefined
      ? { width: typeof width === "number" ? `${width}px` : width }
      : {}),
    ...(height !== undefined
      ? { height: typeof height === "number" ? `${height}px` : height }
      : {}),
    ...style,
  };

  return (
    <div
      ref={cardRef}
      data-glow=""
      style={inlineStyles}
      className={cn(
        !customSize && `${sizeMap[size]} aspect-[3/4] grid grid-rows-[1fr_auto] p-4 gap-4`,
        "relative rounded-[20px] border border-[#2f2c29]/80 bg-[#0d131d]/75 shadow-lg md:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] transition-colors duration-200",
        className,
      )}
      {...props}
    >
      <div data-glow-halo="" aria-hidden="true" />
      {children}
    </div>
  );
};

export { GlowCard };
export default GlowCard;
