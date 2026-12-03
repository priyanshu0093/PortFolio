"use client";

import * as React from "react";
import { Instagram, Twitter, Github, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const ULogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 29.667 31.69"
    {...props}
  >
    <path d="M12.827,1.628A1.561,1.561,0,0,1,14.31,0h2.964a1.561,1.561,0,0,1,1.483,1.628v11.9a9.252,9.252,0,0,1-2.432,6.852q-2.432,2.409-6.963,2.409T2.4,20.452Q0,18.094,0,13.669V1.628A1.561,1.561,0,0,1,1.483,0h2.98A1.561,1.561,0,0,1,5.947,1.628V13.191a5.635,5.635,0,0,0,.85,3.451,3.153,3.153,0,0,0,2.632,1.094,3.032,3.032,0,0,0,2.582-1.076,5.836,5.836,0,0,0,.816-3.486Z" />
    <path
      d="M75.207,20.857a1.561,1.561,0,0,1-1.483,1.628h-2.98a1.561,1.561,0,0,1-1.483-1.628V1.628A1.561,1.561,0,0,1,70.743,0h2.98a1.561,1.561,0,0,1,1.483,1.628Z"
      transform="translate(-45.91 0)"
    />
    <path
      d="M0,80.018A1.561,1.561,0,0,1,1.483,78.39h26.7a1.561,1.561,0,0,1,1.483,1.628v2.006a1.561,1.561,0,0,1-1.483,1.628H1.483A1.561,1.561,0,0,1,0,82.025Z"
      transform="translate(0 -51.963)"
    />
  </svg>
);

export interface GlassCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Card heading; falls back to "Monochrome" in standalone compact mode. */
  title?: React.ReactNode;
  /** Optional eyebrow or numeric index label shown near the header. */
  indexLabel?: string;
  /** Supporting subtitle or description displayed inside the glass surface. */
  subtitle?: React.ReactNode;
  /** Icon rendered inside the elevated top-right 3D circular orb. */
  icon?: React.ComponentType<{ className?: string }>;
  /** Custom footer slot; defaults to compact social buttons when omitted. */
  footer?: React.ReactNode;
  /** "compact" keeps the original 290x300 card; "fluid" fills grid columns cleanly. */
  variant?: "compact" | "fluid";
}

const COMPACT_CIRCLES = [
  { size: "170px", pos: "8px", z: "20px", delay: "0s" },
  { size: "140px", pos: "10px", z: "40px", delay: "0.4s" },
  { size: "110px", pos: "17px", z: "60px", delay: "0.8s" },
  { size: "80px", pos: "23px", z: "80px", delay: "1.2s" },
];

const FLUID_CIRCLES = [
  { size: "136px", pos: "10px", z: "18px", delay: "0s" },
  { size: "108px", pos: "14px", z: "34px", delay: "0.18s" },
  { size: "82px", pos: "18px", z: "50px", delay: "0.34s" },
  { size: "58px", pos: "22px", z: "66px", delay: "0.5s" },
];

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      className,
      title = "Monochrome",
      indexLabel,
      subtitle = "Create, share, and use beautiful custom elements made with CSS.",
      icon: BadgeIcon,
      footer,
      variant = "compact",
      children,
      ...props
    },
    ref,
  ) => {
    const isFluid = variant === "fluid";
    const circles = isFluid ? FLUID_CIRCLES : COMPACT_CIRCLES;

    return (
      <div
        ref={ref}
        className={cn(
          "group md:[perspective:1000px]",
          isFluid ? "w-full h-full" : "h-[300px] w-[290px]",
          className,
        )}
        {...props}
      >
        {/* Mobile: crisp lightweight card without heavy 3D blur overdraw; Desktop: full 3D preserve-3d */}
        <div
          className={cn(
            "relative h-full bg-gradient-to-br from-zinc-900 to-black shadow-2xl transition-all duration-300 ease-out md:[transform-style:preserve-3d]",
            isFluid
              ? "overflow-hidden md:overflow-visible flex flex-col justify-between rounded-[32px] sm:rounded-[38px] border border-[#2f2c29]/70 bg-gradient-to-br from-[#142337]/65 via-[#0b1018] to-[#08090A] p-6 sm:p-7 hover:border-coralRed/40 md:group-hover:[transform:rotate3d(1,1,0,10deg)] md:group-hover:[box-shadow:rgba(0,0,0,0.45)_20px_36px_30px_-25px,rgba(233,127,97,0.08)_0px_18px_28px_0px]"
              : "rounded-[50px] group-hover:[box-shadow:rgba(0,0,0,0.3)_30px_50px_25px_-40px,rgba(0,0,0,0.1)_0px_25px_30px_0px] group-hover:[transform:rotate3d(1,1,0,30deg)]",
          )}
        >
          {/* Frosted glass plane floating forward in Z */}
          <div
            className={cn(
              "pointer-events-none absolute border-b border-l md:[transform-style:preserve-3d]",
              isFluid
                ? "inset-2 rounded-[26px] sm:rounded-[32px] border-white/15 bg-gradient-to-b from-white/[0.11] via-white/[0.04] to-white/[0.02] md:backdrop-blur-sm md:[transform:translate3d(0,0,20px)]"
                : "inset-2 rounded-[55px] border-white/20 bg-gradient-to-b from-white/30 to-white/10 backdrop-blur-sm [transform:translate3d(0,0,25px)]",
            )}
          />

          {/* Top-right stacked 3D concentric glass rings + floating icon orb */}
          <div className="pointer-events-none absolute top-0 right-0 md:[transform-style:preserve-3d]">
            {circles.map((circle, index) => (
              <div
                key={index}
                className={cn(
                  "absolute aspect-square rounded-full transition-all duration-300 ease-out",
                  isFluid
                    ? "bg-white/[0.05] border border-white/[0.06] md:shadow-[rgba(0,0,0,0.35)_-8px_8px_16px_0px]"
                    : "bg-white/10 shadow-[rgba(100,100,111,0.2)_-10px_10px_20px_0px]",
                )}
                style={{
                  width: circle.size,
                  top: circle.pos,
                  right: circle.pos,
                  transform: `translate3d(0, 0, ${circle.z})`,
                  transitionDelay: circle.delay,
                }}
              />
            ))}
            <div
              className={cn(
                "absolute grid aspect-square place-content-center rounded-full bg-white shadow-[rgba(100,100,111,0.25)_-8px_8px_18px_0px] transition-all duration-300 ease-out",
                isFluid
                  ? "w-[44px] sm:w-[48px] md:[transform:translate3d(0,0,80px)] [transition-delay:0.15s] md:group-hover:[transform:translate3d(0,0,102px)]"
                  : "w-[50px] [transform:translate3d(0,0,100px)] [transition-delay:1.6s] group-hover:[transform:translate3d(0,0,120px)]",
              )}
              style={{
                top: isFluid ? "24px" : "30px",
                right: isFluid ? "24px" : "30px",
              }}
            >
              {BadgeIcon ? (
                <BadgeIcon className="size-5 text-[#08090A]" />
              ) : (
                <ULogo className="w-5 fill-black" />
              )}
            </div>
          </div>

          {/* Elevated foreground content */}
          {isFluid ? (
            <div className="relative z-10 flex h-full flex-col justify-between md:[transform-style:preserve-3d] md:[transform:translate3d(0,0,26px)]">
              <div>
                <div className="pr-16 sm:pr-20">
                  {indexLabel && (
                    <span className="font-mono text-xs tracking-widest text-coralRed/90 block mb-1.5">
                      {indexLabel}
                    </span>
                  )}
                  <h3 className="font-accent text-2xl sm:text-3xl text-sand font-normal leading-tight">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="mt-2 text-[11px] sm:text-xs text-mutedBeige/75 uppercase tracking-wider font-light leading-relaxed">
                      {subtitle}
                    </p>
                  )}
                </div>

                {children && (
                  <div className="mt-5 pt-4 border-t border-white/10">
                    {children}
                  </div>
                )}
              </div>

              {footer && (
                <div className="mt-6 pt-3 border-t border-white/10 [transform-style:preserve-3d] [transform:translate3d(0,0,14px)]">
                  {footer}
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="absolute [transform:translate3d(0,0,26px)]">
                <div className="px-7 pt-[100px] pb-0">
                  <span className="block text-xl font-black text-white">
                    {title}
                  </span>
                  <span className="mt-5 block text-[15px] text-zinc-300">
                    {subtitle}
                  </span>
                </div>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between [transform-style:preserve-3d] [transform:translate3d(0,0,26px)]">
                {footer ?? (
                  <>
                    <div className="flex gap-2.5 [transform-style:preserve-3d]">
                      {[
                        { icon: Instagram, delay: "400ms", label: "Instagram" },
                        { icon: Twitter, delay: "600ms", label: "Twitter" },
                        { icon: Github, delay: "800ms", label: "GitHub" },
                      ].map(({ icon: Icon, delay, label }, index) => (
                        <button
                          key={index}
                          type="button"
                          aria-label={label}
                          className="group/social grid h-[30px] w-[30px] place-content-center rounded-full border-none bg-white shadow-[rgba(0,0,0,0.5)_0px_7px_5px_-5px] transition-all duration-200 ease-in-out group-hover:[box-shadow:rgba(0,0,0,0.2)_-5px_20px_10px_0px] group-hover:[transform:translate3d(0,0,50px)] hover:bg-black active:bg-yellow-400"
                          style={{ transitionDelay: delay }}
                        >
                          <Icon className="h-4 w-4 stroke-black transition-colors group-hover/social:stroke-white" />
                        </button>
                      ))}
                    </div>
                    <div className="flex w-2/5 cursor-pointer items-center justify-end transition-all duration-200 ease-in-out hover:[transform:translate3d(0,0,10px)]">
                      <button
                        type="button"
                        className="border-none bg-none text-xs font-bold text-white"
                      >
                        View more
                      </button>
                      <ChevronDown
                        className="h-4 w-4 stroke-white"
                        strokeWidth={3}
                      />
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    );
  },
);

GlassCard.displayName = "GlassCard";

export { GlassCard };
export default GlassCard;
