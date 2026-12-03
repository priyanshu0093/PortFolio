"use client";

import { Flame } from "lucide-react";
import {
  ScrollStackingCards,
  type Project,
} from "@/components/ui/scroll-stacking-cards";

const HACKATHON_DECK_PROJECTS: Project[] = [
  {
    name: "A Una Milla",
    category: "Flight Rewards & Savings Optimizer",
    summary:
      "Full-stack travel platform comparing cash fares against reward-point redemptions to surface points shortfalls and smarter multi-city airfare savings.",
    url: "https://hackathon-1-idea-2-priyanshu-kumawa.vercel.app/",
    display: "a-una-milla.vercel.app",
    image: "/images/projects/a-una-milla.jpg",
    accent: "#e97f61",
    number: "HACK 01",
    badge: "Finalist Project",
    duration: "48h Sprint",
    highlights: [
      "Flight Search: One-way, round-trip & multi-city",
      "Savings Calculator: Cash vs. reward-point value",
      "Points Shortfall: Additional points needed",
      "Saved Trips: Persistent itinerary history",
    ],
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Vitest",
    ],
    githubUrl:
      "https://github.com/priyanshu0093/hackathon-1-Idea-2-Priyanshu-Kumawat",
  },
  {
    name: "PlayMate",
    category: "Sports Matchmaking & Turf Booking",
    summary:
      "Connects players by sport and location while empowering venue owners with JWT role access, real-time SSE updates, and conflict-safe turf reservations.",
    url: "https://hackathon-2-play-mate-priyanshu-kum.vercel.app/",
    display: "playmate.vercel.app",
    image: "/images/projects/playmate.jpg",
    accent: "#d6c8b2",
    number: "HACK 02",
    badge: "Finalist Project",
    duration: "48h Sprint",
    highlights: [
      "Player Matchmaking: Filter by sport & location",
      "Turf Booking: Discover venues & reserve slots",
      "Smart Booking: DB-level double-booking guard",
      "Real-Time Access: Live SSE updates & JWT RBAC",
    ],
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "SSE",
    ],
    githubUrl:
      "https://github.com/priyanshu0093/hackathon-2-playMate-Priyanshu-Kumawat",
  },
];

export default function Hackathon() {
  const deckHeader = (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 max-w-5xl mx-auto">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Flame className="size-3.5 sm:size-4 text-coralRed" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-coralRed font-mono block">
            Vkaps Hackathon · October 2026
          </span>
        </div>
        <h2 className="font-accent text-3xl sm:text-5xl lg:text-6xl text-sand font-normal leading-none tracking-tight">
          Hackathon{" "}
          <span className="font-accent text-coralRed italic inline-block">
            innovations
          </span>
        </h2>
      </div>

      <p className="hidden sm:block text-xs md:text-sm text-sand/75 max-w-md font-light leading-relaxed md:text-right">
        High-velocity full-stack applications engineered under 48-hour sprint
        constraints, deployed live on Vercel.
      </p>
    </div>
  );

  return (
    <section
      id="hackathons"
      className="relative bg-[#08090A] text-mutedBeige overflow-x-clip border-t border-[#2f2c29]/30"
    >
      <ScrollStackingCards
        projects={HACKATHON_DECK_PROJECTS}
        header={deckHeader}
      />
    </section>
  );
}
