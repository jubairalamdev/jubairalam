import SkillFolder from "./SkillFolder";

type SkillItem = { name: string; category?: string };
type SkillFolderData = { title: string; icon: "code" | "settings" | "palette"; skills: SkillItem[] };

export default function SkillsFolders({ folders }: { folders: SkillFolderData[] }) {
  return (
    <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-6 lg:gap-8">
      {folders.map((folder) => (
        <SkillFolder
          key={folder.title}
          title={folder.title}
          icon={folder.icon}
          skills={folder.skills}
        />
      ))}
    </div>
  );
}
