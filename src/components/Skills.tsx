"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { SKILL_GROUPS, type SkillGroup } from "@/data/skills";
import { fadeIn, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";
import {
  FloatingIconsHero,
  type FloatingIconItem,
} from "@/components/ui/floating-icons-hero-section";
import { GlowCard, type GlowColor } from "@/components/ui/spotlight-card";

const SKILL_GLOW_COLORS: GlowColor[] = [
  "coral",
  "blue",
  "orange",
  "purple",
  "green",
  "red",
];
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

const IconPython = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path
      d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3 6.6 3 11s2.7 4.2 2.7 4.2h1.6v-2.1s-.1-2.7 2.6-2.7h4.2s2.4 0 2.4-2.3V4.8s.4-2.3-4.6-2.3Zm-2.2 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
      fill="#3776AB"
    />
    <path
      d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.4 3.1-4-2.7-4.2-2.7-4.2h-1.6v2.1s.1 2.7-2.6 2.7H9.9s-2.4 0-2.4 2.3v3.3s-.4 2.3 4.6 2.3Zm2.2-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
      fill="#FFD43B"
    />
  </svg>
);

const IconCpp = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z" fill="#00599C" />
    <path d="M10.5 14.3a3 3 0 1 1 0-4.6M13.8 12h3m-1.5-1.5v3M18 12h2m-1-1v2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const IconHtml = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="m4 3 1.6 15.8L12 21l6.4-2.2L20 3H4Z" fill="#E34F26" />
    <path d="M16.5 7.5H8l.3 3.2h7.9l-.6 5.6-3.6 1.1-3.6-1.1-.2-2.3h2.1l.1 1.1 1.6.5 1.6-.5.3-2.5H6.5L6 5.5h10.8l-.3 2Z" fill="#fff" />
  </svg>
);

const IconGit = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
    <circle cx="12" cy="9" r="1.4" fill="#fff" />
    <circle cx="12" cy="15.5" r="1.4" fill="#fff" />
    <circle cx="15.5" cy="12" r="1.4" fill="#fff" />
    <path d="M10.5 7.5 12 9v6.5m0-6.5 3.5 3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const IconMySQL = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="7" rx="7" ry="2.8" stroke="#F59E0B" strokeWidth="1.6" />
    <path d="M5 7v10c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V7" stroke="#F59E0B" strokeWidth="1.6" />
    <path d="M8.5 12.2c1.2-.8 2.4.8 3.5 0s2.3-.8 3.5 0" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

// 24 floating skill badges distributed across top, upper-mid, inner flanks, lower-mid, and bottom
const FLOATING_SKILL_ICONS: FloatingIconItem[] = [
  // Row 1 (top field — safely below navbar on mobile & desktop)
  { id: 1, icon: IconTypeScript, label: "TypeScript", className: "top-[11%] left-[5%] md:top-[7%] md:left-[6%]" },
  { id: 2, icon: IconReact, label: "React.js", className: "hidden md:block md:top-[6%] md:left-[22%]" },
  { id: 3, icon: IconNext, label: "Next.js", className: "top-[10%] left-[43%] md:top-[6%] md:left-[38%]" },
  { id: 4, icon: IconNode, label: "Node.js", className: "hidden md:block md:top-[6%] md:left-[54%]" },
  { id: 5, icon: IconMongo, label: "MongoDB", className: "hidden md:block md:top-[7%] md:left-[70%]" },
  { id: 6, icon: IconTailwind, label: "Tailwind", className: "top-[11%] left-[79%] md:top-[7%] md:left-[86%]" },

  // Row 2 (upper-middle & center-top field)
  { id: 7, icon: IconJavaScript, label: "JavaScript", className: "top-[24%] left-[7%] md:top-[22%] md:left-[4%]" },
  { id: 8, icon: IconHtml, label: "HTML5", className: "hidden md:block md:top-[20%] md:left-[17%]" },
  { id: 9, icon: IconExpress, label: "Express.js", className: "top-[23%] left-[43%] md:top-[18%] md:left-[29%]" },
  { id: 10, icon: IconPostgres, label: "PostgreSQL", className: "top-[24%] left-[77%] md:top-[18%] md:left-[63%]" },
  { id: 11, icon: IconRedux, label: "Redux", className: "hidden md:block md:top-[20%] md:left-[76%]" },
  { id: 12, icon: IconSocket, label: "Socket.IO", className: "hidden md:block md:top-[24%] md:left-[89%]" },

  // Row 3 (center band & inner flanks framing the hero clearly)
  { id: 13, icon: IconPrisma, label: "Prisma", className: "top-[57%] left-[4%] md:top-[43%] md:left-[7%]" },
  { id: 14, icon: Webhook, label: "REST APIs", className: "hidden md:block md:top-[41%] md:left-[22%]" },
  { id: 16, icon: KeyRound, label: "JWT Auth", className: "hidden md:block md:top-[43%] md:left-[71%]" },
  { id: 17, icon: IconSupabase, label: "Supabase", className: "top-[57%] left-[80%] md:top-[46%] md:left-[87%]" },

  // Row 4 (lower-middle & center-bottom field)
  { id: 18, icon: IconGit, label: "Git", className: "hidden md:block md:top-[64%] md:left-[5%]" },
  { id: 19, icon: IconGitHubBrand, label: "GitHub", className: "top-[72%] left-[21%] md:top-[62%] md:left-[19%]" },
  { id: 20, icon: Blocks, label: "shadcn/ui", className: "hidden md:block md:top-[79%] md:left-[31%]" },
  { id: 21, icon: IconVercel, label: "Vercel", className: "top-[72%] left-[64%] md:top-[79%] md:left-[64%]" },
  { id: 22, icon: IconCpp, label: "C++", className: "hidden md:block md:top-[67%] md:left-[78%]" },

  // Row 5 (bottom fill)
  { id: 23, icon: Layers, label: "Mongoose", className: "top-[84%] left-[6%] md:top-[82%] md:left-[12%]" },
  { id: 24, icon: IconMySQL, label: "MySQL", className: "top-[84%] left-[43%] md:top-[81%] md:left-[47%]" },
  { id: 25, icon: ShieldCheck, label: "RBAC", className: "top-[84%] left-[79%] md:top-[81%] md:left-[86%]" },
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
  Python: IconPython,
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

interface FloatingSkillPillProps {
  skill: string;
  SkillIcon: IconComponent;
  index: number;
  cardIndex: number;
  cardMouseRef: React.MutableRefObject<{ x: number; y: number } | null>;
  subscribe: (fn: () => void) => () => void;
  reduced: boolean | null;
  finePointer: boolean;
}

function PillBadgeBody({
  skill,
  SkillIcon,
  floatDuration,
  floatDelay,
  reduced,
}: {
  skill: string;
  SkillIcon: IconComponent;
  floatDuration: string;
  floatDelay: string;
  reduced: boolean | null;
}) {
  return (
    <>
      <span
        className={cn(
          "inline-flex shrink-0 items-center",
          !reduced && "animate-float-micro",
        )}
        style={
          {
            "--float-duration": floatDuration,
            "--float-delay": floatDelay,
          } as React.CSSProperties
        }
      >
        <SkillIcon className="size-3.5 shrink-0 text-coralRed/90" />
      </span>
      <span>{skill}</span>
    </>
  );
}

const pillClassName =
  "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-light text-sand/90 bg-[#08090A]/80 border border-[#2f2c29] hover:border-coralRed/60 hover:text-sand transition-colors";

/**
 * Desktop-only mouse repulsion chip; touch devices render a static outer <span>
 * so mobile mounts zero per-pill Framer Motion spring loops.
 */
function DesktopInteractiveSkillPill({
  skill,
  SkillIcon,
  floatDuration,
  floatDelay,
  cardMouseRef,
  subscribe,
  reduced,
}: {
  skill: string;
  SkillIcon: IconComponent;
  floatDuration: string;
  floatDelay: string;
  cardMouseRef: React.MutableRefObject<{ x: number; y: number } | null>;
  subscribe: (fn: () => void) => () => void;
  reduced: boolean | null;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  React.useEffect(() => {
    if (reduced) {
      x.set(0);
      y.set(0);
      return;
    }

    return subscribe(() => {
      const mouse = cardMouseRef.current;
      const node = ref.current;
      if (!mouse || !node) {
        x.set(0);
        y.set(0);
        return;
      }

      const rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = mouse.x - cx;
      const dy = mouse.y - cy;
      const distance = Math.hypot(dx, dy);

      if (distance > 0 && distance < 110) {
        const angle = Math.atan2(dy, dx);
        const force = (1 - distance / 110) * 10;
        x.set(-Math.cos(angle) * force);
        y.set(-Math.sin(angle) * force);
      } else {
        x.set(0);
        y.set(0);
      }
    });
  }, [x, y, cardMouseRef, subscribe, reduced]);

  return (
    <motion.span
      ref={ref}
      style={{ x: springX, y: springY }}
      className={pillClassName}
    >
      <PillBadgeBody
        skill={skill}
        SkillIcon={SkillIcon}
        floatDuration={floatDuration}
        floatDelay={floatDelay}
        reduced={reduced}
      />
    </motion.span>
  );
}

/**
 * Interactive floating skill badge sharing lightweight GPU float on mobile
 * and pointer repulsion on desktop.
 */
function FloatingSkillPill({
  skill,
  SkillIcon,
  index,
  cardIndex,
  cardMouseRef,
  subscribe,
  reduced,
  finePointer,
}: FloatingSkillPillProps) {
  const floatDuration = `${(2.6 + (((index * 3 + cardIndex) * 0.45) % 1.5)).toFixed(2)}s`;
  const floatDelay = `${(-(((index + cardIndex) * 0.4) % 2.0)).toFixed(2)}s`;

  if (finePointer) {
    return (
      <DesktopInteractiveSkillPill
        skill={skill}
        SkillIcon={SkillIcon}
        floatDuration={floatDuration}
        floatDelay={floatDelay}
        cardMouseRef={cardMouseRef}
        subscribe={subscribe}
        reduced={reduced}
      />
    );
  }

  return (
    <span className={pillClassName}>
      <PillBadgeBody
        skill={skill}
        SkillIcon={SkillIcon}
        floatDuration={floatDuration}
        floatDelay={floatDelay}
        reduced={reduced}
      />
    </span>
  );
}

interface AnimatedSkillCardProps {
  group: SkillGroup;
  idx: number;
  CategoryIcon: IconComponent;
  finePointer: boolean;
}

/**
 * Category card with ambient floating background icons and shared per-card pointer listeners.
 */
function AnimatedSkillCard({
  group,
  idx,
  CategoryIcon,
  finePointer,
}: AnimatedSkillCardProps) {
  const reduced = useReducedMotion();
  const cardMouseRef = React.useRef<{ x: number; y: number } | null>(null);
  const listenersRef = React.useRef<Set<() => void>>(new Set());
  const rafRef = React.useRef(0);

  React.useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const subscribe = React.useCallback((fn: () => void) => {
    listenersRef.current.add(fn);
    return () => {
      listenersRef.current.delete(fn);
    };
  }, []);

  const notify = React.useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      listenersRef.current.forEach((fn) => fn());
    });
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer || reduced) return;
    cardMouseRef.current = { x: event.clientX, y: event.clientY };
    notify();
  };

  const handleMouseLeave = () => {
    cardMouseRef.current = null;
    notify();
  };

  const previewIcons = group.skills
    .slice(0, 3)
    .map((skill) => ({
      skill,
      Icon: SKILL_ICON_MAP[skill] ?? CategoryIcon,
    }));

  return (
    <motion.div
      variants={fadeIn("up", idx * 0.05)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="h-full"
    >
      <GlowCard
        customSize
        glowColor={SKILL_GLOW_COLORS[idx % SKILL_GLOW_COLORS.length]}
        className="group h-full flex flex-col justify-between p-6 sm:p-7"
      >
        <div className="relative z-10">
          {/* Card Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-xs tracking-widest text-coralRed/90 block mb-1.5">
                {`0${idx + 1} / ARSENAL`}
              </span>
              <h3 className="font-accent text-2xl sm:text-3xl text-sand font-normal leading-tight">
                {group.category}
              </h3>
              {group.subtitle && (
                <p className="mt-2 text-[11px] sm:text-xs text-mutedBeige/75 uppercase tracking-wider font-light leading-relaxed">
                  {group.subtitle}
                </p>
              )}
            </div>

            <div className="grid size-10 shrink-0 place-content-center rounded-full border border-white/15 bg-[#08090A]/80 text-coralRed/90 transition-colors group-hover:border-coralRed/50">
              <span
                className={cn("inline-flex", !reduced && "animate-float-micro")}
                style={
                  {
                    "--float-duration": `${(3.1 + idx * 0.25).toFixed(2)}s`,
                    "--float-delay": `${(-idx * 0.4).toFixed(2)}s`,
                  } as React.CSSProperties
                }
              >
                <CategoryIcon className="size-4.5" />
              </span>
            </div>
          </div>

          {/* Interactive Skill Pills */}
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5 sm:gap-2">
            {group.skills.map((skill, sIdx) => {
              const SkillIcon = SKILL_ICON_MAP[skill] ?? Terminal;
              return (
                <FloatingSkillPill
                  key={skill}
                  skill={skill}
                  SkillIcon={SkillIcon}
                  index={sIdx}
                  cardIndex={idx}
                  cardMouseRef={cardMouseRef}
                  subscribe={subscribe}
                  reduced={reduced}
                  finePointer={finePointer}
                />
              );
            })}
          </div>
        </div>

        {/* Footer Preview Icons & Skill Count */}
        <div className="relative z-10 mt-6 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex gap-2">
            {previewIcons.map(({ skill, Icon }, pIdx) => (
              <span
                key={skill}
                title={skill}
                className="grid size-7 place-content-center rounded-full border border-white/15 bg-[#0b1320] text-sand shadow-sm md:shadow-[rgba(0,0,0,0.6)_0px_8px_10px_-4px]"
              >
                <span
                  className={cn("inline-flex", !reduced && "animate-float-micro")}
                  style={
                    {
                      "--float-duration": `${(2.8 + pIdx * 0.35).toFixed(2)}s`,
                      "--float-delay": `${(-pIdx * 0.5).toFixed(2)}s`,
                    } as React.CSSProperties
                  }
                >
                  <Icon className="size-3.5 text-coralRed/90" />
                </span>
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-sand/70 transition-colors duration-200 group-hover:text-coralRed">
            {group.skills.length} Skills
          </span>
        </div>
      </GlowCard>
    </motion.div>
  );
}

export default function Skills() {
  const matrixRef = React.useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = React.useState(false);
  const [matrixInView, setMatrixInView] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  React.useEffect(() => {
    const el = matrixRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMatrixInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setMatrixInView(entries[0]?.isIntersecting ?? false),
      { rootMargin: "150px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      className="relative bg-[#08090A] text-mutedBeige overflow-x-clip border-t border-[#2f2c29]/30"
    >
      {/* Floating Interactive Tech Icons Hero */}
      <FloatingIconsHero
        title="Technical arsenal"
        subtitle="Engineering responsive interfaces, resilient APIs, real-time engines, and cloud-scale databases — built to ship fast and scale cleanly."
        ctaText="Explore Full Stack"
        ctaHref="#skills-matrix"
        icons={FLOATING_SKILL_ICONS}
      />

      {/* Categorized Full Stack Skills with Spotlight GlowCard Hover Effect across all 6 cards */}
      <div
        ref={matrixRef}
        id="skills-matrix"
        data-paused={matrixInView ? "false" : "true"}
        className="site-container pb-16 sm:pb-24 lg:pb-32 pt-6 sm:pt-10"
      >
        <motion.div
          variants={staggerContainer(0.06, 0.03)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
        >
          {SKILL_GROUPS.map((group, idx) => {
            const CategoryIcon = CATEGORY_ICONS[group.category] ?? Radio;
            return (
              <AnimatedSkillCard
                key={group.category}
                group={group}
                idx={idx}
                CategoryIcon={CategoryIcon}
                finePointer={finePointer}
              />
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
