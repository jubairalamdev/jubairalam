import heroCopy from "@/dataManager/hero/copywrite.json";
import heroData from "@/dataManager/hero/data.json";

import HeroBackground from "./background/HeroBackground";
import HeroContent from "./contents/HeroContent";

const hero = {
  ...heroCopy,
  ...heroData,
  primaryAction: { ...heroCopy.primaryAction, ...heroData.primaryAction },
  secondaryAction: { ...heroCopy.secondaryAction, ...heroData.secondaryAction },
};

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate h-[100svh] max-h-[1100px] w-full overflow-hidden bg-brand-ink lg:snap-start lg:snap-always"
    >
      <HeroBackground />
      <HeroContent {...hero} />
    </section>
  );
}
