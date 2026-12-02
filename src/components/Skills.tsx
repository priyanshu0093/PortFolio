"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/skills";
import { fadeIn, staggerContainer } from "@/lib/animations";
import {
  FloatingIconsHero,
  type FloatingIconItem,
} from "@/components/ui/floating-icons-hero-section";
import {
  Binary,
  Blocks,
  Bot,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  HardDrive,
  KeyRound,
  Layers,
  Layout,
  Lock,
  Palette,
  Radio,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Triangle,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";

// Brand & technical vector icons for the floating hero
const IconReact = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
  </svg>
);

const IconNext = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#d6c8b2" strokeWidth="1.5" />
    <path d="M8.5 16V8l7.8 9.6" stroke="#d6c8b2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15.5 8v5.5" stroke="#d6c8b2" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const IconTypeScript = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
    <path d="M7 11h5m-2.5 0v7.5M14.2 17.8c.7.5 1.5.7 2.4.7 1.3 0 2.1-.6 2.1-1.6 0-.9-.6-1.4-2-1.8-1.3-.4-2.1-.9-2.1-2 0-1.1.9-1.9 2.3-1.9.8 0 1.5.2 2 .5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const IconJavaScript = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
    <path d="M10.5 11.5v5.3c0 1.3-.7 2-1.8 2-.8 0-1.4-.4-1.7-1M14.2 17.6c.5.7 1.3 1.1 2.3 1.1 1.2 0 2-.6 2-1.5 0-.8-.6-1.2-1.8-1.6-1.2-.4-1.9-.9-1.9-1.9 0-1 .8-1.7 2-1.7.8 0 1.5.3 2 .8" stroke="#111" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const IconNode = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z" stroke="#5FA04E" strokeWidth="1.8" fill="#5FA04E" fillOpacity="0.15" />
    <path d="M9.5 15V9l5 6V9" stroke="#5FA04E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconMongo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12 2.5s5.5 5.2 5.5 10.7c0 3.7-2.4 6.7-5.5 7.6-3.1-.9-5.5-3.9-5.5-7.6C6.5 7.7 12 2.5 12 2.5Z" fill="#47A248" />
    <path d="M12 6v15.5" stroke="#d6c8b2" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const IconTailwind = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M7.5 10.5c1-3 3-4.5 6-4.5 3.6 0 4.5 2.7 6.3 3.2 1.2.3 2.2-.1 3.2-1.2-1 3-3 4.5-6 4.5-3.6 0-4.5-2.7-6.3-3.2-1.2-.3-2.2.1-3.2 1.2ZM1.5 16.5c1-3 3-4.5 6-4.5 3.6 0 4.5 2.7 6.3 3.2 1.2.3 2.2-.1 3.2-1.2-1 3-3 4.5-6 4.5-3.6 0-4.5-2.7-6.3-3.2-1.2-.3-2.2.1-3.2 1.2Z" fill="#38BDF8" />
  </svg>
);

const IconPostgres = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" stroke="#60A5FA" strokeWidth="1.6" />
    <path d="M4.5 6.5v11c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2v-11" stroke="#60A5FA" strokeWidth="1.6" />
    <path d="M4.5 12c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2" stroke="#60A5FA" strokeWidth="1.6" />
  </svg>
);

const IconRedux = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="6" r="2" fill="#A78BFA" />
    <circle cx="6.5" cy="16.5" r="2" fill="#A78BFA" />
    <circle cx="17.5" cy="16.5" r="2" fill="#A78BFA" />
    <path d="M7.5 15.5c-1.5-3.5.3-7.5 3.8-8.7M16.5 15.5c2-3.2.6-7.5-3-8.7M8 17c3.5 1.8 7.5.7 9-2" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const IconSocket = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke="#e97f61" strokeWidth="1.6" />
    <path d="M13 6.5 8 13h4l-1 4.5 5-6.5h-4l1-4.5Z" fill="#e97f61" />
  </svg>
);

const IconPrisma = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12.3 3 4 17l5.8 4L20 17.5 12.3 3Z" stroke="#818CF8" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M12.3 3v14.8L20 17.5" stroke="#818CF8" strokeWidth="1.4" />
  </svg>
);

const IconSupabase = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M13 2.5 4.5 14h7l-1 7.5L19.5 10h-7L13 2.5Z" fill="#3ECF8E" />
  </svg>
);

const IconExpress = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M4 12h7M4 8.5h8.5M4 15.5h8.5M14.5 8.5l5.5 7M20 8.5l-5.5 7" stroke="#d6c8b2" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const IconGitHubBrand = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="#d6c8b2">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const IconVercel = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="#d6c8b2">
    <path d="M12 3L2 20h20L12 3z" />
  </svg>
);

const IconCpp = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z" fill="#00599C" />
    <path d="M10.5 14.3a3 3 0 1 1 0-4.6M13.8 12h3m-1.5-1.5v3M18 12h2m-1-1v2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// 16 floating interactive skill badges distributed cleanly around the central hero
const FLOATING_SKILL_ICONS: FloatingIconItem[] = [
  { id: 1, icon: IconTypeScript, label: "TypeScript", className: "top-[12%] left-[5%] md:top-[10%] md:left-[8%]" },
  { id: 2, icon: IconReact, label: "React.js", className: "top-[11%] left-[29%] md:top-[7%] md:left-[24%]" },
  { id: 3, icon: IconNext, label: "Next.js", className: "hidden md:block md:top-[6%] md:left-[44%]" },
  { id: 4, icon: IconNode, label: "Node.js", className: "top-[11%] right-[29%] md:top-[7%] md:right-[26%]" },
  { id: 5, icon: IconMongo, label: "MongoDB", className: "top-[12%] right-[5%] md:top-[10%] md:right-[8%]" },
  { id: 6, icon: IconJavaScript, label: "JavaScript", className: "hidden md:block md:top-[28%] md:left-[5%]" },
  { id: 7, icon: IconTailwind, label: "Tailwind", className: "hidden md:block md:top-[28%] md:right-[5%]" },
  { id: 8, icon: IconExpress, label: "Express.js", className: "hidden md:block top-[48%] left-[11%]" },
  { id: 9, icon: IconPostgres, label: "PostgreSQL", className: "hidden md:block top-[48%] right-[11%]" },
  { id: 10, icon: IconRedux, label: "Redux", className: "hidden md:block bottom-[25%] left-[6%]" },
  { id: 11, icon: IconSocket, label: "Socket.IO", className: "hidden md:block bottom-[25%] right-[6%]" },
  { id: 12, icon: IconPrisma, label: "Prisma", className: "bottom-[7%] left-[8%] md:bottom-[10%] md:left-[10%]" },
  { id: 13, icon: IconSupabase, label: "Supabase", className: "hidden md:block md:bottom-[7%] md:left-[28%]" },
  { id: 14, icon: IconGitHubBrand, label: "GitHub", className: "bottom-[6%] left-[43%] md:bottom-[6%] md:left-[47%]" },
  { id: 15, icon: IconVercel, label: "Vercel", className: "hidden md:block md:bottom-[7%] md:right-[26%]" },
  { id: 16, icon: IconCpp, label: "C++", className: "bottom-[7%] right-[8%] md:bottom-[10%] md:right-[9%]" },
];

type IconComponent = React.ComponentType<{ className?: string }>;

const CATEGORY_ICONS: Record<string, IconComponent> = {
  Languages: Code2,
  Frontend: Layout,
  "Backend & Realtime": Server,
  "Databases & ORM": Database,
  "Tools & Cloud": Cloud,
  "Computer Science": Cpu,
};

const SKILL_ICON_MAP: Record<string, IconComponent> = {
  "JavaScript (ES6+)": IconJavaScript,
  TypeScript: IconTypeScript,
  "C++": IconCpp,
  C: Terminal,
  SQL: Database,
  "React.js": IconReact,
  "Next.js": IconNext,
  "Redux Toolkit": IconRedux,
  "Tailwind CSS": IconTailwind,
  "HTML5 / CSS3": FileCode2,
  "shadcn/ui": Blocks,
  Bootstrap: Palette,
  "Framer Motion": Sparkles,
  "Node.js": IconNode,
  "Express.js": IconExpress,
  "RESTful APIs": Webhook,
  "Socket.IO": IconSocket,
  "JWT Authentication": KeyRound,
  "Role-Based Access Control (RBAC)": ShieldCheck,
  MongoDB: IconMongo,
  "Mongoose ODM": Layers,
  PostgreSQL: IconPostgres,
  MySQL: HardDrive,
  "Prisma ORM": IconPrisma,
  Supabase: IconSupabase,
  Git: GitBranch,
  GitHub: Github,
  Postman: Send,
  Vercel: Triangle,
  Render: Rocket,
  Antigravity: Zap,
  Cursor: Code2,
  Claude: Bot,
  Lovable: Sparkles,
  "Data Structures & Algorithms": Binary,
  "System Design": Workflow,
  "OOP (Object-Oriented Programming)": Braces,
  "DBMS Principles": Database,
  "API Security & Rate Limiting": Lock,
  "Responsive Web Design": Smartphone,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative bg-[#08090A] text-mutedBeige overflow-hidden border-t border-[#2f2c29]/30"
    >
      {/* Floating Interactive Tech Icons Hero */}
      <FloatingIconsHero
        eyebrow="Capabilities & Expertise"
        title="Technical arsenal"
        subtitle="Move your cursor across the stack — honed across multi-tenant SaaS platforms, real-time architectures, and high-concurrency systems."
        ctaText="Explore Full Stack"
        ctaHref="#skills-matrix"
        icons={FLOATING_SKILL_ICONS}
      />

      {/* Categorized Full Stack Skills with Icons */}
      <div
        id="skills-matrix"
        className="site-container pb-16 sm:pb-24 lg:pb-32 pt-6 sm:pt-10"
      >
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
        >
          {SKILL_GROUPS.map((group, idx) => {
            const CategoryIcon = CATEGORY_ICONS[group.category] ?? Radio;
            return (
              <motion.div
                key={group.category}
                variants={fadeIn("up", idx * 0.06)}
                className="group p-5 sm:p-6 lg:p-8 rounded-2xl bg-[#142337]/20 border border-[#2f2c29]/50 hover:border-coralRed/50 transition-all duration-300 hover:bg-[#142337]/35 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-[#2f2c29]/60 mb-4 sm:mb-6">
                    <div className="flex items-center gap-2.5">
                      <span className="size-8 rounded-lg bg-coralRed/10 border border-coralRed/25 flex items-center justify-center text-coralRed">
                        <CategoryIcon className="size-4" />
                      </span>
                      <h3 className="font-accent text-xl sm:text-2xl lg:text-3xl text-sand font-normal">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-coralRed/80 tracking-widest">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-mutedBeige/70 uppercase tracking-wider font-light mb-4 sm:mb-6">
                    {group.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {group.skills.map((skill) => {
                      const SkillIcon = SKILL_ICON_MAP[skill] ?? Terminal;
                      return (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-light text-sand/90 bg-[#08090A]/70 border border-[#2f2c29] group-hover:border-mutedBeige/40 transition-colors"
                        >
                          <SkillIcon className="size-3.5 shrink-0 text-coralRed/90" />
                          <span>{skill}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
