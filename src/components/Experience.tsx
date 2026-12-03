"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EXPERIENCES } from "@/data/portfolio";
import { fadeIn } from "@/lib/animations";
import { ArrowUpRight, Briefcase, Building2 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative pt-20 pb-16 sm:py-24 lg:py-28 bg-[#08090A] text-mutedBeige overflow-x-clip border-t border-[#2f2c29]/30"
    >
      <div className="site-container">
        {/* Compact Single-Line Section Header */}
        <div className="max-w-5xl mx-auto mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.div
            variants={fadeIn("up", 0.05)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
          >
            <span className="text-xs uppercase tracking-[0.25em] text-coralRed font-mono block mb-2">
              Professional Journey
            </span>
            <h2 className="font-accent text-[2rem] min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-sand font-normal leading-none tracking-tight whitespace-nowrap">
              Work{" "}
              <span className="font-accent text-coralRed italic">
                experience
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
            Engineering production SaaS platforms, real-time sockets, and multi-tenant APIs.
          </motion.p>
        </div>

        {/* Fixed Two-Column Minimal Experience Grid with 3D GlassCard Animation */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {EXPERIENCES.map((exp, idx) => {
            const stackItems = exp.stack.split("·").map((s) => s.trim());

            return (
              <motion.div
                key={exp.id}
                variants={fadeIn("up", idx * 0.06)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.05 }}
                className="h-full"
              >
                <GlassCard
                  variant="fluid"
                  indexLabel={`Experience 0${idx + 1} · ${exp.period}`}
                  title={exp.role}
                  subtitle={
                    <span className="inline-flex flex-wrap items-center gap-2 normal-case tracking-normal text-xs sm:text-sm text-mutedBeige font-normal">
                      <Building2 className="size-3.5 text-coralRed/80 shrink-0" />
                      <span>{exp.company}</span>
                      {exp.projectName && (
                        <>
                          <span className="text-mutedBeige/35">·</span>
                          <span className="font-mono text-[11px] text-sand/75">
                            {exp.projectName}
                          </span>
                        </>
                      )}
                    </span>
                  }
                  icon={Briefcase}
                  className="h-full"
                  footer={
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {stackItems.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-mono text-sand/80 bg-[#08090A]/80 border border-[#2f2c29]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        {exp.projectSlug && (
                          <Link
                            href={exp.projectSlug}
                            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-sand/85 hover:text-coralRed transition-colors"
                          >
                            <span>Project</span>
                            <ArrowUpRight className="size-3" />
                          </Link>
                        )}
                        {exp.liveUrl && (
                          <a
                            href={exp.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-coralRed hover:text-sand transition-colors"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="size-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  }
                >
                  <ul className="space-y-2.5">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-sand/85 font-light leading-relaxed"
                      >
                        <span className="inline-block size-1.5 rounded-full bg-coralRed mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
