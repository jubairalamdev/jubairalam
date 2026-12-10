"use client";

import { motion } from "motion/react";

import Description from "@/components/common/description/Description";
import SectionHeading from "@/components/common/sectionHeading/SectionHeading";
import { GithubIcon, MailIcon, PhoneIcon } from "@/components/common/icons/icons";

type ContactLinkData = { type: "email" | "phone" | "github"; label: string; href: string };

const ICONS = { email: MailIcon, phone: PhoneIcon, github: GithubIcon } as const;
const ease = [0.25, 0.1, 0.25, 1] as const;

export default function ContactChannels({
  heading,
  description,
  links,
}: {
  heading: string;
  description: string;
  links: ContactLinkData[];
}) {
  return (
    <>
      <div className="flex flex-col gap-1">
        <SectionHeading as="h3" variant="subsection" text={heading} />
        <Description text={description} variant="muted" className="max-w-xs" />
      </div>

      <div className="flex flex-col gap-3">
        {links.map((link, i) => {
          const Icon = ICONS[link.type] ?? MailIcon;
          const external = link.href.startsWith("http");
          return (
            <motion.a
              key={`${link.type}-${link.label}`}
              href={link.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer noopener" : undefined}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease }}
              className="group flex w-fit items-center gap-3 font-sans text-sm text-brand-white/65 transition-colors duration-200 hover:text-brand-white"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-white/[0.04] transition-all duration-200 group-hover:bg-brand-sky/10">
                <Icon className="h-4 w-4 text-brand-sky/70 transition-colors duration-200 group-hover:text-brand-sky" />
              </span>
              {link.label}
            </motion.a>
          );
        })}
      </div>
    </>
  );
}
