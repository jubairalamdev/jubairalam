"use client";

import * as React from "react";
import { motion } from "motion/react";

import SectionIntro from "@/components/common/sectionIntro/SectionIntro";
import SectionShell from "@/components/common/sectionShell/SectionShell";
import { cn } from "@/lib/utils";
import copy from "@/dataManager/contact/copywrite.json";
import contactData from "@/dataManager/contact/contact.json";

import ContactChannels from "./ContactChannels";
import ContactForm from "./ContactForm";
import ContactGlobe from "./ContactGlobe";

type ContactLinkData = { type: "email" | "phone" | "github"; label: string; href: string };
const data = contactData as { links: ContactLinkData[] };
const ease = [0.25, 0.1, 0.25, 1] as const;

interface ContactWithGlobeProps {
  title?: string;
  subtitle?: string;
  description?: string;
  className?: string;
}

export default function ContactWithGlobe({
  title = copy.title,
  subtitle = copy.subtitle,
  description = copy.description,
  className,
}: ContactWithGlobeProps) {
  return (
    <SectionShell id="contact" labelledBy="contact-heading" className={cn("text-brand-white", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-brand-cyan/10 blur-3xl"
      />

      <div className="section-inner">
        <SectionIntro
          eyebrow={subtitle}
          heading={title}
          description={description}
          headingId="contact-heading"
          className="mb-12"
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.15, ease }}
            className="flex flex-col gap-6"
          >
            <ContactChannels
              heading={copy.panel.heading}
              description={copy.panel.description}
              links={data.links}
            />
            <ContactGlobe />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.3, ease }}
            className="flex flex-col gap-5 rounded-2xl bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8"
          >
            <ContactForm
              heading={copy.form.heading}
              helper={copy.form.helper}
              submitLabel={copy.form.submitLabel}
            />
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
