import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    return {
      title: "Project Not Found — Priyanshu Kumawat",
    };
  }

  return {
    title: `${project.title} — Priyanshu Kumawat`,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.id === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div className="min-h-[100dvh] bg-[#08090A] text-[#d6c8b2] flex flex-col justify-between">
      {/* Top Compact Header */}
      <header className="sticky top-0 z-40 bg-[#08090A]/90 backdrop-blur-md border-b border-[#2f2c29]/50 shrink-0">
        <div className="site-container py-3 sm:py-3.5 flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-mutedBeige hover:text-coralRed transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="font-mono text-xs text-sand/80 tracking-widest">
              {project.number} <span className="text-mutedBeige/40">/</span> 0{PROJECTS.length}
            </span>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-light text-mutedBeige hover:text-sand transition-colors"
            >
              <span>RESUME</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Single-Viewport Main Content */}
      <main className="site-container flex-1 py-4 sm:py-6 lg:py-5 flex flex-col justify-between gap-4 lg:gap-5">
        {/* Project Header + Inline CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 shrink-0">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-coralRed">
                Project {project.number}
              </span>
              <span className="text-mutedBeige/30">•</span>
              <span className="font-mono text-xs uppercase tracking-widest text-mutedBeige/80">
                {project.category}
              </span>
              <span className="text-mutedBeige/30">•</span>
              <span className="font-mono text-xs uppercase tracking-widest text-mutedBeige/60">
                {project.year}
              </span>
            </div>

            <h1 className="font-accent text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] text-sand font-normal leading-[0.98] tracking-tight">
              {project.title}
            </h1>

            <p className="mt-2.5 text-xs sm:text-sm lg:text-base text-sand/85 font-light leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </div>

          {/* Primary Action Links */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {project.liveUrl && (
              <InteractiveHoverLink
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                text="Live Demo"
              />
            )}
            {project.githubUrl && (
              <InteractiveHoverLink
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                text="GitHub Source"
                className="bg-[#142337]/30"
              />
            )}
          </div>
        </div>

        {/* Visual Showcase + Architecture Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch flex-1 min-h-0">
          {/* Showcase Image */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[320px] rounded-2xl overflow-hidden border border-[#2f2c29]/80 bg-[#0c1726] shadow-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={
                  project.imageFit === "contain"
                    ? "object-contain p-5 sm:p-7"
                    : "object-cover"
                }
              />
              {project.imageFit !== "contain" && (
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090A]/75 via-transparent to-transparent pointer-events-none" />
              )}

              {project.metrics && (
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-2.5 sm:p-3 rounded-xl bg-[#08090A]/90 backdrop-blur-md border border-[#2f2c29] flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs uppercase tracking-wider font-mono text-mutedBeige">
                    {project.metrics.label}
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-coralRed">
                    {project.metrics.value}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Details Column: Highlights & Tech Stack */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#142337]/15 border border-[#2f2c29]/60 flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-xs uppercase tracking-[0.22em] text-coralRed font-mono mb-3">
                Architecture Highlights
              </h2>
              <ul className="space-y-2">
                {project.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-sand/90 font-light leading-snug"
                  >
                    <span className="inline-block size-1.5 rounded-full bg-coralRed mt-1.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#2f2c29]/50">
              <h2 className="text-xs uppercase tracking-[0.22em] text-mutedBeige/70 font-mono mb-2.5">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono text-sand/90 bg-[#08090A]/80 border border-[#2f2c29]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Compact Sequential Next / Previous Project Bar */}
        <nav
          aria-label="More Projects"
          className="pt-3 border-t border-[#2f2c29]/50 grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0"
        >
          <Link
            href={`/projects/${prevProject.id}`}
            className="group px-4 py-2.5 rounded-xl bg-[#142337]/10 border border-[#2f2c29]/60 hover:border-coralRed/50 transition-all flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-widest text-mutedBeige/60 block">
                Previous Project
              </span>
              <span className="font-accent text-xl sm:text-2xl text-sand group-hover:text-coralRed transition-colors truncate block">
                {prevProject.title}
              </span>
            </div>
            <ArrowLeft className="size-4 text-mutedBeige group-hover:text-coralRed group-hover:-translate-x-1 transition-all shrink-0" />
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            className="group px-4 py-2.5 rounded-xl bg-[#142337]/10 border border-[#2f2c29]/60 hover:border-coralRed/50 transition-all flex items-center justify-between gap-3 sm:text-right"
          >
            <ArrowRight className="size-4 text-mutedBeige group-hover:text-coralRed group-hover:translate-x-1 transition-all shrink-0 order-last sm:order-first" />
            <div className="sm:ml-auto min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-widest text-mutedBeige/60 block">
                Next Project
              </span>
              <span className="font-accent text-xl sm:text-2xl text-sand group-hover:text-coralRed transition-colors truncate block">
                {nextProject.title}
              </span>
            </div>
          </Link>
        </nav>
      </main>
    </div>
  );
}
