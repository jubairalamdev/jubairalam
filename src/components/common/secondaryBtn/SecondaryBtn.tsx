"use client";

import type { MouseEventHandler } from "react";

import { createActionHandler } from "../buttonAction";
import SpecularButton, {
  type SpecularButtonProps,
} from "../specularButton/SpecularButton";

export type SecondaryBtnProps = Omit<
  SpecularButtonProps,
  "tint" | "tintOpacity" | "textColor" | "lineColor" | "baseColor" | "idleIntensity"
> & {
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function SecondaryBtn({
  href,
  onClick,
  size = "md",
  className = "",
  children,
  ...rest
}: SecondaryBtnProps) {
  return (
    <SpecularButton
      {...rest}
      size={size}
      radius={14}
      tint="#05070d"
      tintOpacity={0.92}
      textColor="#f6f8ff"
      lineColor="#abdaff"
      baseColor="#334155"
      intensity={0.95}
      idleIntensity={0.28}
      shineSize={11}
      shineFade={36}
      thickness={1.2}
      glow={0.8}
      followMouse={false}
      proximity={240}
      className={["font-medium", className].filter(Boolean).join(" ")}
      onClick={createActionHandler(href, onClick)}
    >
      {children}
    </SpecularButton>
  );
}
