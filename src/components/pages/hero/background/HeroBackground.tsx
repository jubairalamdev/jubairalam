import { Suspense, lazy } from "react";

const GradientASCII = lazy(() => import("./GradientASCII"));

const BRAND_COLORS = ["#1e3fd8", "#f6f8ff", "#abdaff", "#38bdf8"];

export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 overflow-hidden bg-brand-ink"
    >
      <Suspense fallback={null}>
        <GradientASCII
          colors={BRAND_COLORS}
          shape="horizon"
          characters=" .:*#"
          cellSize={20}
          density={0.55}
          glyphOpacity={0.5}
          gradientOpacity={0.82}
          glow={0.2}
          softness={0.6}
          scale={1.2}
          flow={0.55}
          speed={0}
          grain={0}
          variation={1}
          mouseInteraction={false}
          clickEffect="none"
          intro={false}
          className="absolute inset-0"
        />
      </Suspense>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,transparent_0%,rgba(5,7,13,0.32)_58%,rgba(5,7,13,0.88)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-brand-ink/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-brand-ink via-brand-ink/85 to-transparent" />
    </div>
  );
}
