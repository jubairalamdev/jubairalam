import Description from "@/components/common/description/Description";
import Eyebrow from "@/components/common/eyebrow/Eyebrow";
import SectionHeading from "@/components/common/sectionHeading/SectionHeading";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  eyebrow?: string;
  heading: string;
  description?: string;
  headingId?: string;
  align?: "left" | "center";
  className?: string;
  headingClassName?: string;
  descriptionClassName?: string;
};

export default function SectionIntro({
  eyebrow,
  heading,
  description,
  headingId,
  align = "center",
  className,
  headingClassName,
  descriptionClassName,
}: SectionIntroProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        centered ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? <Eyebrow text={eyebrow} /> : null}
      <SectionHeading
        as="h2"
        id={headingId}
        text={heading}
        className={cn(
          "text-[clamp(2rem,5vw,3.5rem)] leading-[0.98] tracking-[-0.04em] text-brand-white",
          headingClassName,
        )}
      />
      {description ? (
        <Description
          text={description}
          className={cn(
            "max-w-xl text-sm leading-6 text-brand-white/68 sm:text-base",
            centered && "mx-auto",
            descriptionClassName,
          )}
        />
      ) : null}
    </div>
  );
}
