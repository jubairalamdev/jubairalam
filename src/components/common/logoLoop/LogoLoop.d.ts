import type { CSSProperties, ReactNode } from "react";

type LogoNodeItem = {
  node: ReactNode;
  href?: string;
  title?: string;
  ariaLabel?: string;
  hoverColor?: string;
};

type LogoImageItem = {
  src: string;
  alt?: string;
  href?: string;
  title?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  hoverColor?: string;
};

export type LogoItem = LogoNodeItem | LogoImageItem;

export type LogoLoopProps = {
  logos: LogoItem[];
  speed?: number;
  direction?: "left" | "right" | "up" | "down";
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  renderItem?: (item: LogoItem, key: string) => ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  layout?: "line" | "wave" | "arc" | "orbit";
  bend?: number;
  tiltX?: number;
  tiltY?: number;
  focus?: number;
  magnify?: number;
  labels?: "none" | "inline" | "below" | "hover";
  muted?: number;
  draggable?: boolean;
  step?: boolean;
  scrollBoost?: number;
  intro?: boolean;
};

declare const LogoLoop: (props: LogoLoopProps) => ReactNode;
export default LogoLoop;
