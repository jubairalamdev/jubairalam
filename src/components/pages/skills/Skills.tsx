"use client";

import LogoLoop, { type LogoItem } from "@/components/common/logoLoop/LogoLoop";
import SectionHeading from "@/components/common/sectionHeading/SectionHeading";
import Description from "@/components/common/description/Description";
import skillsData from "@/dataManager/skills/skills.json";
import SkillFolder from "./SkillFolder";
import {
  SiExpress,
  SiFigma,
  SiFramer,
  SiGit,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
  SiWordpress,
} from "react-icons/si";

type SkillItem = { name: string; category?: string };
type SkillFolderData = {
  title: string;
  icon: "code" | "settings" | "palette";
  skills: SkillItem[];
};

const data = skillsData as {
  folders: SkillFolderData[];
  note: string;
};

const techLogos: LogoItem[] = [
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61DAFB" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org", hoverColor: "#F6F8FF" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/docs/Web/JavaScript", hoverColor: "#F7DF1E" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", hoverColor: "#3178C6" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org", hoverColor: "#5FA04E" },
  { node: <SiExpress />, title: "Express", href: "https://expressjs.com", hoverColor: "#F6F8FF" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com", hoverColor: "#47A248" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com", hoverColor: "#F05032" },
  { node: <SiLinux />, title: "Linux", href: "https://www.kernel.org", hoverColor: "#FCC624" },
  { node: <SiWordpress />, title: "WordPress", href: "https://wordpress.org", hoverColor: "#21759B" },
  { node: <SiFigma />, title: "Figma", href: "https://www.figma.com", hoverColor: "#F24E1E" },
  { node: <SiFramer />, title: "Framer Motion", href: "https://www.framer.com/motion/", hoverColor: "#F6F8FF" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-brand-ink px-5 py-20 sm:px-8 sm:py-24 lg:min-h-[100svh] lg:snap-start lg:snap-always lg:py-28"
    >
      <div className="relative mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            as="h2"
            id="skills-heading"
            text="Skills & Tools"
            className="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[0.98] tracking-[-0.04em] text-brand-white"
          />
          <Description
            text="A mix of engineering, product sense, and creative craft I use to build clean, useful digital experiences."
            className="mx-auto mt-5 max-w-xl text-sm leading-6 text-brand-white/68 sm:text-base"
          />
        </div>

        <div className="relative mt-12 sm:mt-14">
          <LogoLoop
            logos={techLogos}
            speed={90}
            direction="left"
            logoHeight={46}
            gap={58}
            pauseOnHover={false}
            draggable={false}
            fadeOut
            fadeOutWidth={0.14}
            ariaLabel="Skills and technologies"
            className="text-brand-white/90"
          />
        </div>

        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-6 lg:gap-8">
          {data.folders.map((folder) => (
            <SkillFolder
              key={folder.title}
              title={folder.title}
              icon={folder.icon}
              skills={folder.skills}
            />
          ))}
        </div>

        <p className="mt-10 text-center font-sans text-sm text-brand-sky/70 sm:mt-12">
          <span className="mr-2 inline-block align-middle text-brand-sky/50" aria-hidden="true">
            ↳
          </span>
          {data.note}
        </p>
      </div>
    </section>
  );
}
