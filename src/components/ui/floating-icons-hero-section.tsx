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

// A single icon component with its own motion logic
const Icon = ({
  mouseX,
  mouseY,
  iconData,
  index,
}: {
  mouseX: React.MutableRefObject<number>;
  mouseY: React.MutableRefObject<number>;
  iconData: FloatingIconItem;
  index: number;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);

  // Motion values for the icon's position, with spring physics for smooth movement
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  React.useEffect(() => {
    const handleMouseMove = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const distance = Math.sqrt(
          Math.pow(mouseX.current - (rect.left + rect.width / 2), 2) +
            Math.pow(mouseY.current - (rect.top + rect.height / 2), 2),
        );

        // If the cursor is close enough, repel the icon
        if (distance < 150) {
          const angle = Math.atan2(
            mouseY.current - (rect.top + rect.height / 2),
            mouseX.current - (rect.left + rect.width / 2),
          );
          // The closer the cursor, the stronger the repulsion
          const force = (1 - distance / 150) * 50;
          x.set(-Math.cos(angle) * force);
          y.set(-Math.sin(angle) * force);
        } else {
          // Return to original position when cursor is away
          x.set(0);
          y.set(0);
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y, mouseX, mouseY]);

  const floatDuration = 5 + ((index * 1.37) % 5);

  return (
    <motion.div
      ref={ref}
      style={{
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        delay: index * 0.05,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("group absolute", iconData.className)}
    >
      {/* Inner wrapper for the continuous floating animation */}
      <motion.div
        className="flex flex-col items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 p-2.5 sm:p-3 rounded-2xl sm:rounded-3xl shadow-xl bg-card/80 backdrop-blur-md border border-border/40 hover:border-primary/50 transition-colors"
        animate={{
          y: [0, -8, 0, 8, 0],
          x: [0, 6, 0, -6, 0],
          rotate: [0, 5, 0, -5, 0],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <iconData.icon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-foreground" />
      </motion.div>
      {iconData.label ? (
        <span className="pointer-events-none mt-1.5 block text-center font-mono text-[10px] tracking-wider text-muted-foreground/80 opacity-80 group-hover:text-primary group-hover:opacity-100 transition-colors">
          {iconData.label}
        </span>
      ) : null}
    </motion.div>
  );
};

const FloatingIconsHero = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & FloatingIconsHeroProps
>(
  (
    { className, title, subtitle, ctaText, ctaHref, icons, eyebrow, ...props },
    ref,
  ) => {
    // Refs to track the raw mouse position
    const mouseX = React.useRef(0);
    const mouseY = React.useRef(0);

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
      mouseX.current = event.clientX;
      mouseY.current = event.clientY;
    };

    return (
      <section
        ref={ref}
        onMouseMove={handleMouseMove}
        className={cn(
          "relative w-full min-h-[780px] sm:min-h-[680px] lg:min-h-[760px] flex items-center justify-center overflow-hidden bg-background",
          className,
        )}
        {...props}
      >
        {/* Container for the background floating icons */}
        <div className="pointer-events-none sm:pointer-events-auto absolute inset-0 w-full h-full">
          {icons.map((iconData, index) => (
            <Icon
              key={iconData.id}
              mouseX={mouseX}
              mouseY={mouseY}
              iconData={iconData}
              index={index}
            />
          ))}
        </div>

        {/* Radial dark scrim behind foreground text so headline stays crystal clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,9,10,0.88)_0%,rgba(8,9,10,0.45)_45%,transparent_75%)]"
        />

        {/* Container for the foreground content */}
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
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
