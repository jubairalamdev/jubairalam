import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = {
  as?: "p" | "span";
  text: ReactNode;
  className?: string;
};

export default function Eyebrow({ as: Tag = "p", text, className }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "font-sans text-xs font-semibold uppercase tracking-[0.28em] text-brand-sky/75",
        className,
      )}
    >
      {text}
    </Tag>
  );
}
