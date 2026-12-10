"use client";

import FolderFloat from "@/components/common/folderFloat/FolderFloat";

type SkillItem = { name: string; category?: string };

type SkillFolderProps = {
  title: string;
  subtitle?: string;
  icon: "code" | "settings" | "palette";
  skills: SkillItem[];
};

export default function SkillFolder({ title, subtitle, skills }: SkillFolderProps) {
  const items = skills.map((skill) => skill.name);
  const countLabel = subtitle ?? `${skills.length} ${skills.length === 1 ? "skill" : "skills"}`;

  return (
    <div className="mx-auto mt-12 flex w-full max-w-[340px] flex-col items-center">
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
