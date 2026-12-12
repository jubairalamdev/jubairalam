"use client";

import { useEffect, useState } from "react";

import { CodeIcon, FolderIcon, HomeIcon, MessageIcon, UserIcon } from "@/components/common/icons/icons";
import PillNav from "@/components/common/pillNav/PillNav";
import navCopy from "@/dataManager/navbar/copywrite.json";

type NavIcon = "home" | "user" | "code" | "folder" | "message";
type NavItem = { label: string; href: string; icon?: NavIcon };
type NavCopy = {
  logo: { href: string; alt: string; src: string };
  ariaLabel: string;
  activeHref?: string;
  items: NavItem[];
};

const copy = navCopy as NavCopy;

const navIcons: Record<NavIcon, typeof HomeIcon> = {
  home: HomeIcon,
  user: UserIcon,
  code: CodeIcon,
  folder: FolderIcon,
  message: MessageIcon,
};

export default function Navbar() {
  const [activeHref, setActiveHref] = useState(
    copy.activeHref ?? copy.items[0]?.href ?? "#home",
  );

  useEffect(() => {
    const sectionIds = copy.items
      .map((item) => item.href)
      .filter((href) => href.startsWith("#"))
      .map((href) => href.slice(1));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const syncFromScroll = () => {
      const marker = window.innerHeight * 0.45;
      let current = sections[0]?.id ?? sectionIds[0];

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom >= marker) {
          current = section.id;
          break;
        }
        if (rect.top <= marker) current = section.id;
      }

      if (current) setActiveHref(`#${current}`);
    };

    syncFromScroll();
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", syncFromScroll);

    return () => {
      window.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("resize", syncFromScroll);
    };
  }, []);

  const textItems = copy.items.map(({ label, href }) => ({ label, href }));
  const iconItems = copy.items.map(({ label, href, icon }) => {
    const Icon = icon ? navIcons[icon] : null;
    return {
      href,
      label: "",
      ariaLabel: label,
      icon: Icon ? <Icon className="h-[18px] w-[18px]" /> : undefined,
    };
  });

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <div className="pointer-events-auto">
        <div className="hidden sm:block">
          <PillNav
            logo={copy.logo.src}
            logoAlt={copy.logo.alt}
            logoHref={copy.logo.href}
            items={textItems}
            activeHref={activeHref}
            onItemClick={(item) => {
              if (item.href) setActiveHref(item.href);
            }}
            theme="dark"
            layout="split"
            itemStyle="pill"
            hoverEffect="fill"
            indicator="none"
            surface="glass"
            size="md"
            highlightColor="#abdaff"
            highlightTextColor="#05070d"
            ariaLabel={copy.ariaLabel}
          />
        </div>

        <div className="sm:hidden">
          <PillNav
            logo={copy.logo.src}
            logoAlt={copy.logo.alt}
            logoHref={copy.logo.href}
            items={iconItems}
            activeHref=""
            theme="dark"
            layout="split"
            itemStyle="pill"
            hoverEffect="fill"
            indicator="none"
            surface="glass"
            size="md"
            collapse="never"
            highlightColor="#abdaff"
            highlightTextColor="#05070d"
            ariaLabel={copy.ariaLabel}
          />
        </div>
      </div>
    </header>
  );
}
