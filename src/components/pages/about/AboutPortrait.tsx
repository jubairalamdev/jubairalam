import type { CSSProperties, ReactNode } from "react";

type AboutPortraitProps = {
  maskStyle: CSSProperties;
  children: ReactNode;
};

export default function AboutPortrait({ maskStyle, children }: AboutPortraitProps) {
  return (
    <div
      className="relative mx-auto w-full max-w-[31rem] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]"
      style={maskStyle}
    >
      {children}
    </div>
  );
}
