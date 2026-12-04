"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// Interface for the props of each individual icon.
export interface FloatingIconItem {
  id: number;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  className: string; // Used for custom positioning of the icon.
  label?: string;
}

// Interface for the main hero component's props.
export interface FloatingIconsHeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  icons: FloatingIconItem[];
  eyebrow?: string;
}

function BadgeVisual({
  iconData,
  index,
}: {
  iconData: FloatingIconItem;
  index: number;
}) {
  const floatDuration = `${(3.6 + ((index * 1.13) % 2.2)).toFixed(2)}s`;
  const floatDelay = `${(-((index * 0.55) % 3.2)).toFixed(2)}s`;

  return (
    <>
      <div
        className="animate-float-badge flex flex-col items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 p-2.5 sm:p-3 rounded-2xl sm:rounded-3xl shadow-lg md:shadow-xl bg-card/90 border border-border/40 hover:border-primary/50 transition-colors"
        style={
          {
            "--float-duration": floatDuration,
            "--float-delay": floatDelay,
          } as React.CSSProperties
        }
      >
        <iconData.icon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-foreground" />
      </div>
      {iconData.label ? (
        <span className="pointer-events-none mt-1.5 block text-center font-mono text-[10px] tracking-wider text-muted-foreground/80 opacity-80 group-hover:text-primary group-hover:opacity-100 transition-colors">
          {iconData.label}
        </span>
      ) : null}
    </>
  );
}

// Desktop-only spring cursor repulsion wrapper (not mounted on mobile touch devices)
function DesktopRepulsionIcon({
  mouseX,
  mouseY,
  iconData,
  index,
}: {
  mouseX: React.MutableRefObject<number>;
  mouseY: React.MutableRefObject<number>;
  iconData: FloatingIconItem;
  index: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  React.useEffect(() => {
    let frame = 0;

    const handleMouseMove = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const distance = Math.hypot(
          mouseX.current - (rect.left + rect.width / 2),
          mouseY.current - (rect.top + rect.height / 2),
        );

        if (distance < 150) {
          const angle = Math.atan2(
            mouseY.current - (rect.top + rect.height / 2),
            mouseX.current - (rect.left + rect.width / 2),
          );
          const force = (1 - distance / 150) * 50;
          x.set(-Math.cos(angle) * force);
          y.set(-Math.sin(angle) * force);
        } else {
          x.set(0);
          y.set(0);
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [x, y, mouseX, mouseY]);

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      className={cn("group absolute", iconData.className)}
    >
      <BadgeVisual iconData={iconData} index={index} />
    </motion.div>
  );
}

const FloatingIconsHero = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & FloatingIconsHeroProps
>(
  (
    { className, title, subtitle, ctaText, ctaHref, icons, eyebrow, ...props },
    ref,
  ) => {
    const mouseX = React.useRef(0);
    const mouseY = React.useRef(0);
    const localRef = React.useRef<HTMLElement>(null);
    const [inView, setInView] = React.useState(false);
    const [isFinePointer, setIsFinePointer] = React.useState(false);

    React.useEffect(() => {
      const mq = window.matchMedia("(pointer: fine)");
      const sync = () => setIsFinePointer(mq.matches);
      sync();
      mq.addEventListener("change", sync);
      return () => mq.removeEventListener("change", sync);
    }, []);

    React.useEffect(() => {
      const el = localRef.current;
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: "150px 0px" },
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    const setMergedRef = React.useCallback(
      (node: HTMLElement | null) => {
        localRef.current = node;
        if (typeof ref === "function") ref(node as HTMLDivElement | null);
        else if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current =
            node as HTMLDivElement | null;
        }
      },
      [ref],
    );

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
      if (!isFinePointer) return;
      mouseX.current = event.clientX;
      mouseY.current = event.clientY;
    };

    return (
      <section
        ref={setMergedRef}
        data-paused={!inView}
        onMouseMove={handleMouseMove}
        className={cn(
          "relative w-full min-h-[780px] sm:min-h-[680px] lg:min-h-[760px] flex items-center justify-center overflow-hidden bg-background",
          className,
        )}
        {...props}
      >
        {/* Background floating icons (pure CSS float on mobile; cursor repulsion added on desktop) */}
        <div className="pointer-events-none sm:pointer-events-auto absolute inset-0 w-full h-full">
          {icons.map((iconData, index) =>
            isFinePointer ? (
              <DesktopRepulsionIcon
                key={iconData.id}
                mouseX={mouseX}
                mouseY={mouseY}
                iconData={iconData}
                index={index}
              />
            ) : (
              <div
                key={iconData.id}
                className={cn("group absolute", iconData.className)}
              >
                <BadgeVisual iconData={iconData} index={index} />
              </div>
            ),
          )}
        </div>

        {/* Radial dark scrim softening center behind headline without hiding inner icons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,9,10,0.72)_0%,rgba(8,9,10,0.38)_36%,transparent_70%)]"
        />

        {/* Container for the foreground content */}
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto md:drop-shadow-[0_4px_20px_rgba(8,9,10,0.95)]">
          {eyebrow ? (
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-mono block mb-3">
              {eyebrow}
            </span>
          ) : null}
          <h2 className="font-accent text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight bg-gradient-to-b from-foreground to-foreground/75 text-transparent bg-clip-text leading-none">
            {title}
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base md:text-lg text-muted-foreground font-light leading-relaxed">
            {subtitle}
          </p>
          {ctaText ? (
            <div className="mt-8">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 py-6 text-xs uppercase tracking-widest font-semibold shadow-lg shadow-primary/20"
              >
                <a href={ctaHref}>{ctaText}</a>
              </Button>
            </div>
          ) : null}
        </div>
      </section>
    );
  },
);

FloatingIconsHero.displayName = "FloatingIconsHero";

export { FloatingIconsHero };
export default FloatingIconsHero;
