import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type SectionHeadingVariant = "display" | "section" | "subsection";

type SectionHeadingProps = {
  as?: SectionHeadingTag;
  text: ReactNode;
  variant?: SectionHeadingVariant;
  className?: string;
  id?: string;
};

const variants: Record<SectionHeadingVariant, string> = {
  display:
    "font-heading text-[clamp(2.2rem,6vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-brand-white",
  section: "section-title",
  subsection: "font-heading text-xl font-semibold leading-tight tracking-[-0.02em] text-brand-white",
};

export default function SectionHeading({
  as: Tag = "h2",
  text,
  variant = "section",
  className,
  ...rest
}: SectionHeadingProps) {
  return (
    <Tag className={cn(variants[variant], className)} {...rest}>
      {text}
    </Tag>
  );
}
