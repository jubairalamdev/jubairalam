"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "@/components/common/icons/icons";
import PrimaryBtn from "@/components/common/primaryBtn/PrimaryBtn";
import Description from "@/components/common/description/Description";
import SectionHeading from "@/components/common/sectionHeading/SectionHeading";

import FormDots from "./FormDots";

type Props = {
  heading: string;
  helper: string;
  submitLabel: string;
};

export default function ContactForm({ heading, helper, submitLabel }: Props) {
  const [form, setForm] = useState({ name: "", company: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const fieldClass =
    "mx-1 inline-block border-0 border-b border-dashed border-brand-sky/45 bg-transparent px-1 py-0 text-brand-white placeholder:text-brand-white/30 outline-none transition-colors focus:border-solid focus:border-brand-sky";

  return (
    <>
      <div>
        <SectionHeading as="h3" variant="subsection" text={heading} className="mb-0.5" />
        <Description text={helper} variant="muted" className="text-brand-white/55" />
      </div>

      <FormDots />

      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <p className="font-sans text-base leading-9 text-brand-white/85 sm:text-md sm:leading-10">
          Hi Jubair,
          <br /> I am{" "}
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="full name"
            autoComplete="name"
            required
            className={`${fieldClass} w-36 sm:w-44`}
          />{" "}
          , and I am from{" "}
          <input
            id="contact-company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="company name"
            autoComplete="organization"
            className={`${fieldClass} w-36 sm:w-56`}
          />
          . I had some concerns and would like to meet you for:{" "}
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="describe what you'd like to discuss"
            rows={3}
            required
            className="mt-3 block w-full resize-none border-0 border-b border-dashed border-brand-sky/45 bg-transparent px-1 py-2 font-sans text-base leading-8 text-brand-white placeholder:text-brand-white/30 outline-none transition-colors focus:border-solid focus:border-brand-sky"
          />
        </p>

        <PrimaryBtn
          type="submit"
          className="w-fit px-8"
          icon={<ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
        >
          {submitLabel}
        </PrimaryBtn>
      </form>
    </>
  );
}
