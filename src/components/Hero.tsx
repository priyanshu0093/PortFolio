"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setEnableParallax(query.matches && !reduced);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [reduced]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effects active on desktop only so mobile scrolling stays locked at 60fps
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[100svh] w-full max-w-full flex flex-col justify-between overflow-x-clip bg-[#08090A]"
    >
      {/* Background Image Container */}
      <motion.div
        style={enableParallax ? { y: imageY, scale: imageScale } : undefined}
        className="absolute inset-0 z-0 md:will-change-transform"
      >
        <Image
          src="/images/hero/hero-bg.jpg"
          alt="Priyanshu Kumawat — Sunset silhouette on hilltop with motorcycle"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-[44%_center] md:object-center select-none pointer-events-none"
        />

        {/* Soft top gradient for navbar legibility */}
        <div className="absolute top-0 left-0 right-0 h-36 sm:h-44 bg-gradient-to-b from-[#08090A]/80 via-[#08090A]/30 to-transparent pointer-events-none" />

        {/* Soft bottom gradient to blend into About section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-t from-[#08090A] via-[#08090A]/50 to-transparent pointer-events-none" />
      </motion.div>

      {/* Hero Content Overlay with explicit safe side margins */}
      <motion.div
        style={enableParallax ? { y: textY, opacity: textOpacity } : undefined}
        className="site-container relative z-10 flex flex-col justify-start pt-24 sm:pt-36 lg:pt-40 2xl:pt-48 pb-12 px-6 sm:px-8 md:px-12 pointer-events-none max-w-full"
      >
        <div className="flex flex-col max-w-xl w-full text-left pointer-events-auto">
          {/* Greeting: "Hello, I'm" */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="font-accent text-xl sm:text-2xl md:text-3xl text-sand font-normal leading-tight tracking-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            Hello, I&apos;m
          </motion.p>

          {/* Main Name Heading: "Priyanshu" */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-accent text-[2.75rem] min-[360px]:text-[3.25rem] min-[400px]:text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] text-sand font-normal leading-[0.92] tracking-normal my-1 sm:my-2 select-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] max-w-full"
          >
            {PERSONAL_INFO.name}
          </motion.h1>

          {/* Description lines */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 sm:mt-4 space-y-1.5 max-w-full"
          >
            <p className="font-accent text-base min-[360px]:text-lg sm:text-2xl md:text-3xl text-sand font-normal leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              {PERSONAL_INFO.tagline}
            </p>
            <p className="font-accent text-sm min-[360px]:text-base sm:text-xl md:text-2xl text-sand/90 font-normal leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              {PERSONAL_INFO.secondaryTagline}
            </p>
          </motion.div>

          {/* Professional Subtitle Tag - cleanly wrapped for mobile */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-6 flex items-center gap-2.5 drop-shadow-md max-w-full"
          >
            <span className="inline-block size-2 rounded-full bg-coralRed md:animate-pulse shadow-[0_0_8px_#e97f61] shrink-0" />
            <div className="font-sans text-xs uppercase tracking-wider text-coralRed font-semibold flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>{PERSONAL_INFO.role}</span>
              <span className="text-coralRed/50">•</span>
              <span>{PERSONAL_INFO.subRole}</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle bottom scroll prompt */}
      <div className="site-container relative z-10 pb-6 sm:pb-8 px-6 sm:px-8 md:px-12 flex items-center justify-between text-mutedBeige/70 text-xs tracking-widest uppercase font-mono max-w-full">
        <span className="hidden sm:inline">Indore, India</span>
        <a
          href="#about"
          className="flex items-center gap-2 hover:text-sand transition-colors cursor-pointer ml-auto sm:ml-0"
        >
          <span>Scroll down</span>
          <span className="inline-block animate-bounce">↓</span>
        </a>
      </div>
    </section>
  );
}
