"use client";

import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";
import { fadeIn } from "@/lib/animations";
import { ArrowUpRight, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";

const CONTACT_CHANNELS = [
  {
    label: "Email",
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/priyanshu-kumawat",
    href: PERSONAL_INFO.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/priyanshu0093",
    href: PERSONAL_INFO.github,
    icon: Github,
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-14 sm:py-16 lg:py-20 bg-transparent text-mutedBeige"
    >
      <div className="site-container">
        <motion.div
          variants={fadeIn("up", 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="max-w-5xl mx-auto rounded-3xl border border-[#2f2c29]/80 bg-gradient-to-br from-[#142337]/35 via-[#0c121b]/90 to-[#08090A]/90 p-6 sm:p-9 lg:p-11 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Compact CTA Headline & Quick Info */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-coralRed font-mono block mb-2">
                  Initiate Contact
                </span>
                <h2 className="font-accent text-3xl min-[360px]:text-4xl sm:text-5xl lg:text-6xl text-sand font-normal leading-[1.02] tracking-tight">
                  Let&apos;s build{" "}
                  <span className="font-accent text-coralRed italic block sm:inline">
                    something meaningful.
                  </span>
                </h2>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-sand/80 font-light leading-relaxed max-w-md">
                Have an engineering opportunity, SaaS project, or innovative idea? Let&apos;s connect and collaborate.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 text-xs text-sand/75 font-light">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-coralRed shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-coralRed transition-colors"
                >
                  <Phone className="size-3.5 text-coralRed shrink-0" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>
              </div>

              <div className="pt-2">
                <InteractiveHoverLink
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  text="Resume PDF"
                />
              </div>
            </div>

            {/* Right: Unified Compact Channel Rows */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#2f2c29]/80 bg-[#08090A]/85 divide-y divide-[#2f2c29]/60 overflow-hidden">
                {CONTACT_CHANNELS.map(({ label, value, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 hover:bg-[#142337]/30 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="size-9 rounded-xl bg-coralRed/10 border border-coralRed/20 flex items-center justify-center text-coralRed shrink-0">
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-mono uppercase tracking-widest text-mutedBeige/65">
                          {label}
                        </span>
                        <span className="block text-xs sm:text-sm font-light text-sand group-hover:text-coralRed transition-colors truncate">
                          {value}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-mutedBeige/70 group-hover:text-coralRed group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
