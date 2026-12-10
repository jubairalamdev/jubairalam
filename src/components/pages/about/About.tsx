"use client";

import { ArrowUpRightIcon, GithubIcon } from "@/components/common/icons/icons";
import PixelTransition from "@/components/common/pixelTransition/PixelTransition";
import PrimaryBtn from "@/components/common/primaryBtn/PrimaryBtn";
import SecondaryBtn from "@/components/common/secondaryBtn/SecondaryBtn";
import SectionShell from "@/components/common/sectionShell/SectionShell";
import SectionHeading from "@/components/common/sectionHeading/SectionHeading";
import Eyebrow from "@/components/common/eyebrow/Eyebrow";
import Description from "@/components/common/description/Description";
import aboutCopy from "@/dataManager/about/copywrite.json";
import aboutData from "@/dataManager/about/data.json";

import AboutHighlights from "./AboutHighlights";
import AboutPortrait from "./AboutPortrait";

const about = {
  ...aboutCopy,
  ...aboutData,
  primaryAction: { ...aboutCopy.primaryAction, ...aboutData.primaryAction },
  secondaryAction: { ...aboutCopy.secondaryAction, ...aboutData.secondaryAction },
};

const maskStyle = {
  WebkitMaskImage: `url(${about.image.maskSrc})`,
  maskImage: `url(${about.image.maskSrc})`,
};

export default function About() {
  return (
    <SectionShell id="about" labelledBy="about-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_20%_45%,rgba(30,63,216,0.18),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full bg-brand-sky/8 blur-3xl"
      />

      <div className="section-inner grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="mx-auto w-full max-w-[34rem]">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(171,218,255,0.16),transparent_68%)] blur-2xl"
            />
            <AboutPortrait maskStyle={maskStyle}>
              <PixelTransition
                firstContent={
                  <img
                    src={about.image.src}
                    alt={about.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[center_20%] grayscale contrast-[1.06]"
                  />
                }
                secondContent={
                  <div className="relative h-full w-full">
                    <img
                      src={about.image.src}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[center_20%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-ink/45 via-transparent to-brand-sky/10"
                    />
                  </div>
                }
                pixelColor="#abdaff"
                mosaic={0.1}
                gridSize={12}
                pixelShape="square"
                gap={2}
                pattern="random"
                pixelAnimation="fade"
                randomness={0.28}
                animationStepDuration={0.35}
                trigger="hover"
                aspectRatio="108%"
                style={{ width: "100%", borderRadius: 0 }}
              />
            </AboutPortrait>
          </div>

          <p className="section-note mt-4 text-center text-brand-sky/55">
            {about.portraitNote}
          </p>
        </div>

        <div className="flex flex-col">
          <Eyebrow text={about.subtitle} />
          <SectionHeading
            as="h2"
            id="about-heading"
            text={about.heading}
            className="mt-4 max-w-xl"
          />

          <div className="mt-6 flex max-w-xl flex-col gap-4">
            {about.paragraphs.map((paragraph) => (
              <Description
                key={paragraph}
                text={paragraph}
                className="max-w-none text-left leading-7"
              />
            ))}
          </div>

          <AboutHighlights items={about.highlights} />

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <PrimaryBtn
              href={about.primaryAction.href}
              icon={<ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
            >
              {about.primaryAction.label}
            </PrimaryBtn>

            <SecondaryBtn
              href={about.secondaryAction.href}
              external={about.secondaryAction.external}
              icon={<GithubIcon className="h-4 w-4" />}
              iconPosition="left"
            >
              {about.secondaryAction.label}
            </SecondaryBtn>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
