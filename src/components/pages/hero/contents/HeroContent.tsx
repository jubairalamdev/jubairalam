import Image from "next/image";

import Description from "@/components/common/description/Description";
import PrimaryBtn from "@/components/common/primaryBtn/PrimaryBtn";
import SecondaryBtn from "@/components/common/secondaryBtn/SecondaryBtn";
import SectionHeading from "@/components/common/sectionHeading/SectionHeading";

type HeroAction = {
  label: string;
  href: string;
};

export type HeroContentProps = {
  image: string;
  imageAlt: string;
  heading: string;
  designation: string;
  text: string;
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
};

export default function HeroContent({
  image,
  imageAlt,
  heading,
  designation,
  text,
  primaryAction,
  secondaryAction,
}: HeroContentProps) {
  return (
    <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-end px-5 pb-6 text-center sm:px-8 sm:pb-14 lg:pb-10">
      <div className="relative mb-6 shrink-0 sm:mb-7">
        <div className="rounded-xl text-white shadow-lg shadow-blue-500/50"></div>
        <Image
          src={image}
          alt={imageAlt}
          width={1500}
          height={1500}
          preload
          fetchPriority="high"
          className="relative w-84 sm:w-112 -mb-22 z-1 mask-b-from-70% mask-b-to-100%"
        />
      </div>
<div className="z-2">
  
      <SectionHeading
        as="h1"
        id="hero-heading"
        text={heading}
        className="text-[clamp(2.0rem,6vw,4.5rem)] leading-[0.92] tracking-[-0.045em] text-brand-white"
      />

      <SectionHeading 
        className="mt-4 max-w-2xl text-sm md:text-xl font-medium uppercase text-brand-sky" 
        text={designation} 
      />

      <Description
        text={text}
        className="mt-5 max-w-xl text-xs md:text-sm leading-5 text-brand-white/70 sm:text-base sm:leading-5"
      />

      <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
        <PrimaryBtn href={primaryAction.href} className="w-full sm:w-auto">
          {primaryAction.label}
        </PrimaryBtn>
        <SecondaryBtn href={secondaryAction.href} className="w-full sm:w-auto">
          {secondaryAction.label}
        </SecondaryBtn>
      </div>
    </div>
    
</div>
  );
}
