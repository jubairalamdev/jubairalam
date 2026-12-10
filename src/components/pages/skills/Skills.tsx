"use client";

import SectionIntro from "@/components/common/sectionIntro/SectionIntro";
import SectionShell from "@/components/common/sectionShell/SectionShell";
import copy from "@/dataManager/skills/copywrite.json";
import skillsData from "@/dataManager/skills/skills.json";

import SkillsFolders from "./SkillsFolders";
import SkillsLogoLoop from "./SkillsLogoLoop";

type SkillItem = { name: string; category?: string };
type SkillFolderData = { title: string; icon: "code" | "settings" | "palette"; skills: SkillItem[] };
type SkillLogo = { name: string; icon: string; href: string; color: string };

const data = skillsData as { logos: SkillLogo[]; folders: SkillFolderData[] };

export default function Skills() {
  return (
    <SectionShell id="skills" labelledBy="skills-heading">
      <div className="section-inner">
        <SectionIntro
          eyebrow={copy.subtitle}
          heading={copy.heading}
          description={copy.description}
          headingId="skills-heading"
        />

        <div className="relative mt-12 sm:mt-14">
          <SkillsLogoLoop logos={data.logos} />
        </div>

        <SkillsFolders folders={data.folders} />

        <p className="section-note mt-10 text-center text-brand-sky/70 sm:mt-12">
          <span className="mr-2 inline-block align-middle text-brand-sky/50" aria-hidden="true">
            ↳
          </span>
          {copy.note}
        </p>
      </div>
    </SectionShell>
  );
}
