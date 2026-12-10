"use client";

import type { MouseEventHandler, ReactNode } from "react";

import { createActionHandler } from "@/components/common/buttonAction";
import { cn } from "@/lib/utils";

type ActionVariant = "primary" | "secondary";

type ActionButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: ActionVariant;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  external?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const baseClass =
  "group inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-7 font-sans text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ActionVariant, string> = {
  primary: "bg-brand-white text-brand-ink hover:bg-brand-sky",
  secondary:
    "border border-brand-sky/20 bg-transparent text-brand-white hover:border-brand-sky/45 hover:bg-brand-white/[0.05]",
};

export default function ActionButton({
  href,
  children,
  variant = "primary",
  className,
  icon,
  iconPosition = "right",
  external,
  type = "button",
  onClick,
}: ActionButtonProps) {
  const classes = cn(baseClass, variants[variant], className);
  const content = (
    <>
      {icon && iconPosition === "left" ? <span className="shrink-0">{icon}</span> : null}
      <span>{children}</span>
      {icon && iconPosition === "right" ? <span className="shrink-0">{icon}</span> : null}
    </>
  );

  if (href) {
    const isExternal = external ?? /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer noopener" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={createActionHandler(undefined, onClick)}>
      {content}
    </button>
  );
}
