import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type DescriptionTag = "p" | "span" | "div";
type DescriptionVariant = "body" | "lead" | "muted";

type DescriptionProps = {
  as?: DescriptionTag;
  text: ReactNode;
  variant?: DescriptionVariant;
  className?: string;
  id?: string;
};

const variants: Record<DescriptionVariant, string> = {
  body: "section-copy",
  lead: "font-sans text-sm leading-5 text-brand-white/70 sm:text-base sm:leading-6",
  muted: "font-sans text-sm leading-relaxed text-brand-white/60",
};

export default function Description({
  as: Tag = "p",
  text,
  variant = "body",
  className,
  ...rest
}: DescriptionProps) {
  return (
    <Tag className={cn(variants[variant], className)} {...rest}>
      {text}
    </Tag>
  );
}
