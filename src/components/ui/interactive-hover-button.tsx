import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InteractiveHoverButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
}

export interface InteractiveHoverLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  text?: string;
}

function getButtonClasses(className?: string) {
  return cn(
    "group relative inline-flex min-w-[8.5rem] w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#2f2c29] bg-background px-7 py-2.5 text-center text-xs uppercase tracking-wider font-semibold text-foreground transition-colors hover:border-primary/60 active:scale-95",
    className,
  );
}

function InteractiveHoverButtonInner({ text }: { text: string }) {
  return (
    <>
      <span className="relative z-10 inline-block translate-x-1.5 whitespace-nowrap transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
        {text}
      </span>
      <div className="absolute inset-0 z-10 flex translate-x-12 items-center justify-center gap-2 whitespace-nowrap text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        <span>{text}</span>
        <ArrowRight className="size-3.5 shrink-0" />
      </div>
      <div className="pointer-events-none absolute left-3.5 top-[calc(50%-4px)] h-2 w-2 scale-[1] rounded-full bg-primary transition-all duration-300 group-hover:left-0 group-hover:top-0 group-hover:h-full group-hover:w-full group-hover:scale-[1.8]" />
    </>
  );
}

const InteractiveHoverButton = React.forwardRef<
  HTMLButtonElement,
  InteractiveHoverButtonProps
>(({ text = "Button", className, ...props }, ref) => {
  return (
    <button ref={ref} className={getButtonClasses(className)} {...props}>
      <InteractiveHoverButtonInner text={text} />
    </button>
  );
});

InteractiveHoverButton.displayName = "InteractiveHoverButton";

const InteractiveHoverLink = React.forwardRef<
  HTMLAnchorElement,
  InteractiveHoverLinkProps
>(({ href, text = "Button", className, target, ...props }, ref) => {
  const isInternalRoute =
    href.startsWith("/") && !href.endsWith(".pdf") && target !== "_blank";

  if (isInternalRoute) {
    return (
      <Link ref={ref} href={href} className={getButtonClasses(className)} {...props}>
        <InteractiveHoverButtonInner text={text} />
      </Link>
    );
  }

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      className={getButtonClasses(className)}
      {...props}
    >
      <InteractiveHoverButtonInner text={text} />
    </a>
  );
});

InteractiveHoverLink.displayName = "InteractiveHoverLink";

export { InteractiveHoverButton, InteractiveHoverLink };
export default InteractiveHoverButton;
