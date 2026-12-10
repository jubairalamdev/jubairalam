"use client";

import { ArrowRight } from "lucide-react";

import Description from "@/components/common/description/Description";
import PixelTransition from "@/components/common/pixelTransition/PixelTransition";
import SectionHeading from "@/components/common/sectionHeading/SectionHeading";
import { Button } from "@/components/ui/button";
import aboutData from "@/dataManager/about/about.json";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-1.046-.014-1.898-2.782.62-3.369-1.21-3.369-1.21-.455-1.184-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.14-4.555-5.072 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.942-2.339 4.81-4.566 5.064.359.318.678.944.678 1.903 0 1.374-.012 2.482-.012 2.82 0 .273.18.59.688.49C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  );
}

type AboutData = {
  subtitle: string;
  heading: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
  image: { src: string; maskSrc: string; alt: string };
};

const data = aboutData as AboutData;

export default function About() {
  const maskStyle = {
    WebkitMaskImage: `url(${data.image.maskSrc})`,
    maskImage: `url(${data.image.maskSrc})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  } as const;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-brand-ink px-5 py-20 sm:px-8 sm:py-24 lg:min-h-[100svh] lg:snap-start lg:snap-always lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_20%_45%,rgba(30,63,216,0.18),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full bg-brand-sky/8 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="mx-auto w-full max-w-[34rem]">
          <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-brand-sky/75">
            {data.subtitle}
          </p>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(171,218,255,0.16),transparent_68%)] blur-2xl"
            />
            <div className="relative mx-auto w-full max-w-[31rem]" style={maskStyle}>
              <PixelTransition
                firstContent={
                  <img
                    src={data.image.src}
                    alt={data.image.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center 20%",
                      filter: "grayscale(100%) contrast(1.06)",
                    }}
                  />
                }
                secondContent={
                  <div className="relative h-full w-full">
                    <img
                      src={data.image.src}
                      alt=""
                      aria-hidden="true"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center 20%",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-ink/45 via-transparent to-brand-sky/10"
                    />
                  </div>
                }
                pixelColor="#aaa"
                mosaic={0.12}
                gridSize={12}
                pixelShape="square"
                gap={2}
                pattern="random"
                pixelAnimation="fade"
                randomness={0.35}
                animationStepDuration={0.45}
                trigger="hover"
                aspectRatio="108%"
                style={{ width: "100%", borderRadius: 0 }}
                className="about-pixel-transition"
              />
            </div>
          </div>

          <p className="mt-4 text-center font-sans text-sm text-brand-sky/55">
            Hover the portrait for a little surprise.
          </p>
        </div>

        <div className="flex flex-col">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-brand-sky/75 lg:hidden">
            {data.subtitle}
          </p>
          <SectionHeading
            as="h2"
            id="about-heading"
            text={data.heading}
            className="mt-4 max-w-xl text-[clamp(2rem,4.8vw,3.5rem)] leading-[0.98] tracking-[-0.04em] text-brand-white"
          />

          <div className="mt-6 flex max-w-xl flex-col gap-4">
            {data.paragraphs.map((paragraph) => (
              <Description
                key={paragraph}
                text={paragraph}
                className="max-w-none text-left text-sm leading-7 text-brand-white/68 sm:text-base"
              />
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-brand-sky/12 pt-6 sm:grid-cols-2">
            {data.highlights.map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-sky/60">
                  {item.label}
                </p>
                <p className="font-sans text-sm leading-6 text-brand-white/82">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              asChild
              className="group h-11 rounded-xl bg-brand-white px-7 font-sans text-sm font-semibold text-brand-ink hover:bg-brand-sky"
            >
              <a href={data.primaryAction.href}>
                {data.primaryAction.label}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-11 rounded-xl border-brand-sky/20 bg-transparent px-7 font-sans text-sm font-semibold text-brand-white hover:border-brand-sky/45 hover:bg-brand-white/[0.05] hover:text-brand-white"
            >
              <a
                href={data.secondaryAction.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                <GithubIcon className="mr-2 h-4 w-4" />
                {data.secondaryAction.label}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
