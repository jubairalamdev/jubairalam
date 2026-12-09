import type { ReactNode } from "react";

type SectionHeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type SectionHeadingProps = {
  as?: SectionHeadingTag;
  text: ReactNode;
  className?: string;
  id?: string;
};

export default function SectionHeading({
  as: Tag = "h2",
  text,
  className,
  ...rest
}: SectionHeadingProps) {
  return (
    <Tag className={["font-heading", className].filter(Boolean).join(" ")} {...rest}>
      {text}
    </Tag>
  );
}
