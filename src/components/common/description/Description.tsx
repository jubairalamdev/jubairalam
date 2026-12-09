import type { ReactNode } from "react";

type DescriptionTag = "p" | "span" | "div";

type DescriptionProps = {
  as?: DescriptionTag;
  text: ReactNode;
  className?: string;
  id?: string;
};

export default function Description({
  as: Tag = "p",
  text,
  className,
  ...rest
}: DescriptionProps) {
  return (
    <Tag className={["font-sans", className].filter(Boolean).join(" ")} {...rest}>
      {text}
    </Tag>
  );
}
