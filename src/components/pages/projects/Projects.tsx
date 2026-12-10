import AccordionGallery from "@/components/common/accordionGallery/AccordionGallery";
import SectionIntro from "@/components/common/sectionIntro/SectionIntro";
import SectionShell from "@/components/common/sectionShell/SectionShell";
import copy from "@/dataManager/projects/copywrite.json";
import projectsData from "@/dataManager/projects/projects.json";

import ProjectsBackdrop from "./ProjectsBackdrop";

type Project = {
  title: string;
  description: string;
  image: string;
  liveUrl: string;
  githubUrl: string;
};

const { projects } = projectsData as { projects: Project[] };

const galleryItems = projects.map((item) => ({
  image: item.image,
  label: item.title,
  description: item.description,
  liveUrl: item.liveUrl,
  githubUrl: item.githubUrl,
  alt: `${item.title} project preview`,
}));

export default function Projects() {
  return (
    <SectionShell id="projects" labelledBy="projects-heading">
      <ProjectsBackdrop />

      <div className="section-inner">
        <SectionIntro
          eyebrow={copy.subtitle}
          heading={copy.heading}
          description={copy.description}
          headingId="projects-heading"
        />

        <div className="mt-12 sm:mt-14">
          <AccordionGallery
            items={galleryItems}
            defaultIndex={0}
            expandRatio={0.52}
            trigger="hover"
            accentColor="#abdaff"
            overlayColor="#05070d"
            textColor="#f6f8ff"
            height={480}
            gap={12}
            radius={18}
            grayscale
            showLabels
            className="projects-accordion"
          />
        </div>

        <p className="section-note mt-5 text-center">{copy.note}</p>
      </div>
    </SectionShell>
  );
}
