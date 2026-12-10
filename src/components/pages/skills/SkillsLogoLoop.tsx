"use client";

import type { ReactNode } from "react";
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

import LogoLoop, { type LogoItem } from "@/components/common/logoLoop/LogoLoop";

type SkillLogo = { name: string; icon: string; href: string; color: string };

const ICONS: Record<string, ReactNode> = {
  react: <SiReact />,
  nextjs: <SiNextdotjs />,
  javascript: <SiJavascript />,
  typescript: <SiTypescript />,
  nodejs: <SiNodedotjs />,
  express: <SiExpress />,
  mongodb: <SiMongodb />,
  git: <SiGit />,
  linux: <SiLinux />,
  wordpress: <SiWordpress />,
  figma: <SiFigma />,
  framer: <SiFramer />,
};

export default function SkillsLogoLoop({ logos }: { logos: SkillLogo[] }) {
  const items: LogoItem[] = logos.map((logo) => ({
    node: ICONS[logo.icon] ?? <span>{logo.name}</span>,
    title: logo.name,
    href: logo.href,
    hoverColor: logo.color,
  }));

  return (
    <LogoLoop
      logos={items}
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
  );
}
