import type { CSSProperties, ReactNode } from "react";

export type PixelTransitionProps = {
  firstContent: ReactNode;
  secondContent: ReactNode;
  gridSize?: number;
  pixelColor?: string;
  mosaic?: number;
  animationStepDuration?: number;
  pattern?: "random" | "dither" | "ripple" | "wipe";
  randomness?: number;
  pixelAnimation?: "pop" | "grow" | "fade";
  pixelShape?: "square" | "rounded" | "circle";
  gap?: number;
  fps?: number;
  trigger?: "hover" | "click";
  active?: boolean;
  once?: boolean;
  onActiveChange?: (active: boolean) => void;
  aspectRatio?: string;
  className?: string;
  style?: CSSProperties;
};

declare const PixelTransition: (props: PixelTransitionProps) => ReactNode;
export default PixelTransition;
