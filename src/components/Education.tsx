"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { EDUCATION, CERTIFICATIONS } from "@/data/portfolio";
import { fadeIn } from "@/lib/animations";
import { TextRoll } from "@/components/ui/animated-menu";
import {
  GraduationCap,
  Award,
  Code2,
  Layers,
  MapPin,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

const CREDENTIAL_ICONS = [Layers, Code2, Award] as const;

export default function Education() {
  const [hoveredTarget, setHoveredTarget] = React.useState<string | null>(null);

  return (
    <section
      id="education"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#08090A] text-mutedBeige overflow-x-clip border-t border-[#2f2c29]/30"
    >
      <div className="site-container">
        {/* Compact Balanced Header */}
        <div className="max-w-5xl mx-auto mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.div
            variants={fadeIn("up", 0.05)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
          >
            <span className="text-xs uppercase tracking-[0.25em] text-coralRed font-mono block mb-2">
              Academics &amp; Credentials
            </span>
            <h2 className="font-accent text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl text-sand font-normal leading-none tracking-tight">
              Education &amp;{" "}
              <span className="font-accent text-coralRed italic">
                accolades
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeIn("up", 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="text-xs sm:text-sm text-sand/75 max-w-sm font-light leading-relaxed md:text-right"
          >
            Undergraduate CS engineering foundation, verified full-stack training, and competitive sprint honors.
          </motion.p>
        </div>

        {/* Aligned Two-Panel Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left: Degree Overview Card */}
          <motion.div
            variants={fadeIn("up", 0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            onMouseEnter={() => setHoveredTarget("degree")}
            onMouseLeave={() => setHoveredTarget(null)}
            className="lg:col-span-5 rounded-3xl border border-[#2f2c29]/75 bg-gradient-to-br from-[#142337]/30 via-[#0c121b]/90 to-[#08090A] p-6 sm:p-8 flex flex-col justify-between hover:border-coralRed/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="inline-flex items-center gap-2">
                  <span className="size-8 rounded-xl bg-coralRed/10 border border-coralRed/25 flex items-center justify-center text-coralRed">
                    <GraduationCap className="size-4" />
                  </span>
                  <span className="text-[11px] font-mono tracking-widest text-coralRed uppercase">
                    Degree
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#08090A]/80 border border-[#2f2c29] text-[11px] font-mono text-coralRed font-medium">
                  {EDUCATION.grade}
                </span>
              </div>

              <h3 className="font-accent text-2xl sm:text-[1.75rem] text-sand font-normal">
                <TextRoll isHovered={hoveredTarget === "degree"}>
                  {EDUCATION.degree}
                </TextRoll>
              </h3>

              <p className="mt-2.5 text-sm sm:text-[15px] text-mutedBeige font-light leading-relaxed">
                {EDUCATION.institution}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#2f2c29]/60 grid grid-cols-2 gap-4 text-xs sm:text-sm">
              <div>
                <span className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-mutedBeige/65 mb-1">
                  <Calendar className="size-3 text-coralRed/80" />
                  Duration
                </span>
                <span className="font-mono text-sand text-xs sm:text-sm">
                  {EDUCATION.period}
                </span>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-mutedBeige/65 mb-1">
                  <MapPin className="size-3 text-coralRed/80" />
                  Location
                </span>
                <span className="text-sand text-xs sm:text-sm">
                  {EDUCATION.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Unified Certifications & Accolades List */}
          <motion.div
            variants={fadeIn("up", 0.14)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="lg:col-span-7 rounded-3xl border border-[#2f2c29]/75 bg-[#0c121b]/80 overflow-hidden divide-y divide-[#2f2c29]/60 flex flex-col justify-between"
          >
            {CERTIFICATIONS.map((cert, idx) => {
              const Icon = CREDENTIAL_ICONS[idx] ?? Award;
              const itemKey = `cert-${idx}`;

              return (
                <div
                  key={cert.title}
                  onMouseEnter={() => setHoveredTarget(itemKey)}
                  onMouseLeave={() => setHoveredTarget(null)}
                  className="flex-1 p-5 sm:p-6 hover:bg-[#142337]/25 transition-colors flex items-start gap-4"
                >
                  <div className="size-9 sm:size-10 rounded-xl bg-coralRed/10 border border-coralRed/25 flex items-center justify-center text-coralRed shrink-0 mt-0.5">
                    <Icon className="size-4 sm:size-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono text-coralRed uppercase tracking-wider">
                        {cert.issuer}
                      </span>
                      <span className="text-[11px] font-mono text-mutedBeige/55 shrink-0">
                        0{idx + 1}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-medium text-sand">
                      <TextRoll isHovered={hoveredTarget === itemKey}>
                        {cert.title}
                      </TextRoll>
                    </h4>

                    {cert.detail && (
                      <p className="mt-1.5 text-xs sm:text-[13px] text-sand/75 font-light leading-relaxed">
                        {cert.detail}
                      </p>
                    )}

                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-sand/80 hover:text-coralRed mt-2.5 transition-colors"
                      >
                        <span>View LeetCode Profile</span>
                        <ArrowUpRight className="size-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
