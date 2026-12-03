"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { fadeIn } from "@/lib/animations";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";

const WHEEL_ITEMS: WorksWheelItem[] = PROJECTS.map((project) => ({
  title: project.title,
  image: project.image,
  imageFit: project.imageFit,
  href: `/projects/${project.id}`,
}));

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  return (
    <section
      id="work"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#08090A] text-mutedBeige overflow-hidden border-t border-[#2f2c29]/30"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-3">
          <motion.div
            variants={fadeIn("up", 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
          >
            <span className="text-xs uppercase tracking-[0.25em] text-coralRed font-mono block mb-2">
              Selected Works
            </span>
            <h2 className="font-accent text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-sand font-normal leading-none tracking-tight">
              Featured{" "}
              <span className="font-accent text-coralRed italic inline-block">
                projects
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="text-xs sm:text-sm font-mono uppercase tracking-widest text-mutedBeige/70"
          >
            Scroll or drag to turn · Click any card for details
          </motion.p>
        </div>

        {/* Interactive 3D Works Wheel Showcase */}
        <div className="w-full h-[68vh] sm:h-[74vh] lg:h-[78vh] min-h-[460px] overflow-hidden">
          <WorksWheel
            items={WHEEL_ITEMS}
            label="Works '26"
            action="View"
            onActiveChange={setActiveIndex}
            className="h-full"
          />
        </div>

        {/* Active Project Summary & Interactive Button */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-mutedBeige/70">
              <span className="text-coralRed">{activeProject.number}</span>
              <span>/</span>
              <span>0{PROJECTS.length}</span>
              <span className="text-mutedBeige/30">•</span>
              <span className="truncate text-sand/85">{activeProject.category}</span>
            </div>
            <p className="mt-1 text-sm sm:text-base text-sand/90 font-light truncate">
              {activeProject.headline}
            </p>
          </div>

          <InteractiveHoverLink
            href={`/projects/${activeProject.id}`}
            text="View Project"
            className="shrink-0 self-start sm:self-auto"
          />
        </div>
      </div>
    </section>
  );
}
