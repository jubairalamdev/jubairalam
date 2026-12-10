import type { MouseEventHandler, ReactNode } from "react";

import ActionButton from "@/components/common/actionButton/ActionButton";

type Props = {
  href?: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  external?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function SecondaryBtn(props: Props) {
  return <ActionButton variant="secondary" {...props} />;
}
