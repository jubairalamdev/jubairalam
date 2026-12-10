import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

export default function SectionShell({
  id,
  labelledBy,
  className,
  children,
}: SectionShellProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("section-shell", className)}>
      {children}
    </section>
  );
}
