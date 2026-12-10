import copywrite from "@/dataManager/hero/copywrite.json";

import HeroBackground from "./background/HeroBackground";
import HeroContent from "./contents/HeroContent";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate h-[100svh] max-h-[1100px] w-full overflow-hidden lg:snap-start lg:snap-always"
    >
      <HeroBackground />
      <HeroContent {...copywrite} />
    </section>
  );
}
