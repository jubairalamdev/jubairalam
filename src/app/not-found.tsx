import Link from "next/link";

import FuzzyText from "@/components/common/fuzzyText/FuzzyText";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-brand-ink px-6 text-brand-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(30,63,216,0.22),transparent_72%)]"
      />

      <div className="relative flex flex-col items-center text-center">
        <FuzzyText
          color="#f6f8ff"
          colorSplit={0}
          trigger="hover"
          direction="horizontal"
          baseIntensity={0.2}
          hoverIntensity={0.5}
          fuzzRange={30}
          sliceSize={1}
          fps={60}
          transitionDuration={0}
          intro={true}
          introDuration={1400}
          letterSpacing={0}
          enableHover={true}
          clickEffect={false}
          glitchMode={false}
          glitchInterval={2000}
          glitchDuration={200}
          fontFamily="var(--font-bricolage), ui-sans-serif, system-ui, sans-serif"
          fontWeight={800}
          fontSize="clamp(7rem, 22vw, 16rem)"
          className="mx-auto"
        >
          404
        </FuzzyText>

        <p className="mt-6 font-sans text-sm tracking-[0.18em] text-brand-sky/70 uppercase">
          Page not found
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-xl border border-brand-sky/25 px-5 py-3 font-sans text-sm font-medium text-brand-white transition-colors duration-200 hover:bg-brand-white/[0.06]"
        >
          Back home
        </Link>
      </div>
    </main>
  );
}
