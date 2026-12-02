"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink, Flame, Trophy, Clock } from "lucide-react";
import { fadeIn } from "@/lib/animations";

interface HackathonProject {
  id: string;
  tag: string;
  number: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  features: string[];
  metrics: { label: string; value: string };
  image: string;
  liveUrl: string;
  githubUrl: string;
  accent: string;
}

const HACKATHON_PROJECTS: HackathonProject[] = [
  {
    id: "hackathon-a-una-milla",
    tag: "Vkaps Hackathon 2026",
    number: "HACK 01",
    title: "A Una Milla",
    category: "Flight Rewards & Savings Optimizer",
    description:
      "A full-stack travel platform that helps users find flight options, compare cash fares with reward-point redemptions, and discover smarter ways to save on air travel.",
    stack: ["React 19", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "Vitest"],
    features: [
      "Flight Search: Search one-way, round-trip, and multi-city flights.",
      "Savings Calculator: Compare cash fares with reward-point redemption values.",
      "Points Shortfall: Calculate additional points needed for a reward booking.",
      "Saved Trips: Save flight itineraries and access previous searches.",
    ],
    metrics: { label: "Sprint Duration", value: "48 Hours" },
    image: "/images/projects/a-una-milla.jpg",
    liveUrl: "https://hackathon-1-idea-2-priyanshu-kumawa.vercel.app/",
    githubUrl: "https://github.com/priyanshu0093/hackathon-1-Idea-2-Priyanshu-Kumawat",
    accent: "#e97f61",
  },
  {
    id: "hackathon-playmate",
    tag: "Vkaps Hackathon 2026",
    number: "HACK 02",
    title: "PlayMate",
    category: "Sports Matchmaking & Turf Booking Platform",
    description:
      "A full-stack sports platform that helps players find teammates, discover sports venues, and book turf slots. It connects players and venue owners through a centralized platform with secure authentication, real-time updates, and reliable booking management.",
    stack: ["React", "Vite", "Node.js", "Express.js", "PostgreSQL", "JWT", "Server-Sent Events (SSE)"],
    features: [
      "Player Matchmaking: Find players by sport and location.",
      "Turf Booking: Discover venues and reserve available slots.",
      "Smart Booking: Prevent double bookings with database-level safeguards.",
      "Real-Time & Secure Access: Live updates with JWT-based role authentication.",
    ],
    metrics: { label: "Sprint Duration", value: "48 Hours" },
    image: "/images/projects/playmate.jpg",
    liveUrl: "https://hackathon-2-play-mate-priyanshu-kum.vercel.app/",
    githubUrl: "https://github.com/priyanshu0093/hackathon-2-playMate-Priyanshu-Kumawat",
    accent: "#d6c8b2",
  },
];

export default function Hackathon() {
  return (
    <section
      id="hackathons"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#08090A] text-mutedBeige overflow-hidden border-t border-[#2f2c29]/30"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 lg:mb-20">
          <motion.div
            variants={fadeIn("up", 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <Flame className="size-4 text-coralRed" />
              <span className="text-xs uppercase tracking-[0.25em] text-coralRed font-mono block">
                Vkaps Hackathon · October 2026
              </span>
            </div>
            <h2 className="font-accent text-4xl sm:text-6xl md:text-8xl lg:text-9xl text-sand font-normal leading-none tracking-tight">
              Hackathon{" "}
              <span className="font-accent text-coralRed italic inline-block">
                innovations
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-sand/80 max-w-2xl font-light leading-relaxed"
          >
            High-velocity full-stack applications engineered under 48-hour sprint constraints during the Vkaps Hackathon, deployed live on Vercel.
          </motion.p>
        </div>

        {/* Hackathon Projects Grid */}
        <div className="space-y-10 sm:space-y-16 lg:space-y-20">
          {HACKATHON_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              variants={fadeIn("up", idx * 0.15)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="p-5 sm:p-8 md:p-12 lg:p-14 rounded-3xl bg-[#142337]/15 border border-[#2f2c29]/70 hover:border-coralRed/50 transition-all duration-300 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-center">
                {/* Content Side */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-5 sm:space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-coralRed/15 text-coralRed border border-coralRed/30">
                        <Trophy className="size-3" />
                        <span>Finalist Project</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#08090A] text-sand/80 border border-[#2f2c29]">
                        <Clock className="size-3 text-sand/60" />
                        <span>48h Sprint</span>
                      </span>
                      <span className="font-mono text-xs text-mutedBeige/60 tracking-wider">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="font-accent text-2xl sm:text-4xl md:text-5xl text-sand font-normal leading-tight">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-widest text-coralRed mt-1">
                      {project.category}
                    </p>

                    <p className="mt-3 text-sm sm:text-base md:text-lg text-sand/90 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div>
                    <span className="text-xs uppercase tracking-widest text-mutedBeige/70 font-mono block mb-2 sm:mb-3">
                      Sprint Architecture Highlights
                    </span>
                    <ul className="space-y-2">
                      {project.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-sand/85 font-light leading-snug"
                        >
                          <span className="inline-block size-1.5 rounded-full bg-coralRed mt-1.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Badges & CTA Action Links */}
                  <div className="pt-4 sm:pt-6 border-t border-[#2f2c29]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded text-xs font-mono text-sand/80 bg-[#08090A]/70 border border-[#2f2c29]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0 pt-2 sm:pt-0">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-coralRed text-[#08090A] hover:bg-white transition-all font-medium text-xs tracking-wider uppercase shadow-lg shadow-coralRed/20 active:scale-95"
                      >
                        <ExternalLink className="size-3.5" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-[#08090A] border border-[#2f2c29] text-sand hover:text-coralRed hover:border-coralRed/40 transition-colors text-xs tracking-wider uppercase font-medium"
                      >
                        <Github className="size-3.5" />
                        <span>Repo</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Visual Media Showcase */}
                <div className="lg:col-span-5 flex flex-col justify-center order-first lg:order-last">
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden border border-[#2f2c29] bg-[#0c1726] shadow-2xl group">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090A]/85 via-[#08090A]/20 to-transparent pointer-events-none" />

                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-2.5 sm:p-3.5 rounded-xl bg-[#08090A]/90 backdrop-blur-md border border-[#2f2c29] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-coralRed animate-pulse" />
                        <span className="text-[11px] sm:text-xs uppercase tracking-wider font-mono text-mutedBeige">
                          {project.metrics.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-coralRed">
                        {project.metrics.value}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
