import type { ReactNode } from "react";

export type FuzzyTextProps = {
  children: ReactNode;
  fontSize?: number | string;
  fontWeight?: string | number;
  fontFamily?: string;
  color?: string;
  colorSplit?: number;
  trigger?: "hover" | "always" | "click";
  enableHover?: boolean;
  baseIntensity?: number;
  hoverIntensity?: number;
  fuzzRange?: number;
  fps?: number;
  direction?: "horizontal" | "vertical" | "both";
  transitionDuration?: number;
  intro?: boolean;
  introDuration?: number;
  clickEffect?: boolean;
  glitchMode?: boolean;
  glitchInterval?: number;
  glitchDuration?: number;
  gradient?: string[] | null;
  letterSpacing?: number;
  sliceSize?: number;
  className?: string;
};

declare const FuzzyText: (props: FuzzyTextProps) => any;
export default FuzzyText;
