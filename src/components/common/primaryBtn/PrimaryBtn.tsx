"use client";

import type { MouseEventHandler } from "react";

import { createActionHandler } from "../buttonAction";
import SpecularButton, {
  type SpecularButtonProps,
} from "../specularButton/SpecularButton";

export type PrimaryBtnProps = Omit<
  SpecularButtonProps,
  "tint" | "tintOpacity" | "textColor" | "lineColor" | "baseColor" | "idleIntensity"
> & {
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function PrimaryBtn({
  href,
  onClick,
  size = "md",
  className = "",
  children,
  ...rest
}: PrimaryBtnProps) {
  return (
    <SpecularButton
      {...rest}
      size={size}
      radius={14}
      tint="#f6f8ff"
      tintOpacity={1}
      textColor="#05070d"
      lineColor="#ffffff"
      baseColor="#abdaff"
      intensity={1}
      idleIntensity={0.5}
      shineSize={12}
      shineFade={38}
      thickness={1.2}
      glow={0.9}
      followMouse={false}
      proximity={240}
      className={["font-medium", className].filter(Boolean).join(" ")}
      onClick={createActionHandler(href, onClick)}
    >
      {children}
    </SpecularButton>
  );
}
