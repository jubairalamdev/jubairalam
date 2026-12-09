"use client";

import FolderFloat from "@/components/common/folderFloat/FolderFloat";

type SkillItem = {
  name: string;
  category?: string;
};

type SkillFolderProps = {
  title: string;
  subtitle?: string;
  icon: "code" | "settings" | "palette";
  skills: SkillItem[];
};

function TitleIcon({ kind }: { kind: SkillFolderProps["icon"] }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (kind === "code") {
    return (
      <svg {...common}>
        <path d="M8 8L4 12L8 16" />
        <path d="M16 8L20 12L16 16" />
        <path d="M13 6L11 18" />
      </svg>
    );
  }

  if (kind === "settings") {
    return (
      <svg {...common}>
        <path d="M12 3.5L13.2 5.2L15.2 4.8L16 6.7L17.9 7.5L17.5 9.5L19.2 10.7L18.2 12.5L19.2 14.3L17.5 15.5L17.9 17.5L16 18.3L15.2 20.2L13.2 19.8L12 21.5L10.3 19.8L8.3 20.2L7.5 18.3L5.6 17.5L6 15.5L4.3 14.3L5.3 12.5L4.3 10.7L6 9.5L5.6 7.5L7.5 6.7L8.3 4.8L10.3 5.2L12 3.5Z" />
        <circle cx="12" cy="12.5" r="2.8" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M12 3.5C7.85786 3.5 4.5 6.63401 4.5 10.5C4.5 12.8616 5.75258 14.9447 7.67188 16.2617C8.32464 16.7098 8.75 17.4307 8.75 18.2285V19C8.75 19.8284 9.42157 20.5 10.25 20.5H13.75C14.5784 20.5 15.25 19.8284 15.25 19V18.2285C15.25 17.4307 15.6754 16.7098 16.3281 16.2617C18.2474 14.9447 19.5 12.8616 19.5 10.5C19.5 6.63401 16.1421 3.5 12 3.5Z" />
      <path d="M9.5 20.5H14.5" />
      <path d="M10 14.5C10 13.3954 10.8954 12.5 12 12.5C13.1046 12.5 14 13.3954 14 14.5V17.5H10V14.5Z" />
    </svg>
  );
}

export default function SkillFolder({ title, subtitle, icon, skills }: SkillFolderProps) {
  const items = skills.map((skill) => skill.name);
  const countLabel = subtitle ?? `${skills.length} ${skills.length === 1 ? "skill" : "skills"}`;

  return (
    <div className="mx-auto flex w-full max-w-[340px] mt-12 flex-col items-center">
      {/* <div className="mb-5 flex items-center gap-3 text-brand-white">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky/10 text-brand-sky ring-1 ring-brand-sky/20">
          <TitleIcon kind={icon} />
        </span>
        <div>
          <p className="font-heading text-lg font-semibold leading-none tracking-[-0.02em] text-brand-white">{title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-brand-sky/60">{countLabel}</p>
        </div>
      </div> */}

      <FolderFloat
        items={items}
        label={title}
        sublabel={countLabel}
        trigger="hover"
        closeOnSelect={false}
        physics
        drift={0.45}
        folderColor="#162247"
        frontColor="#22366f"
        paperColor="#eaf3ff"
        itemColor="#f6f8ff"
        itemTextColor="#0b1228"
        labelColor="#f6f8ff"
        width={240}
        height={160}
        radius={16}
        spread={170}
        lift={34}
        tilt={7}
        flapAngle={36}
        restAngle={16}
        openDuration={520}
        stagger={40}
        bounce={0.28}
        className="mx-auto"
      />
    </div>
  );
}
