import AccordionGallery from "@/components/common/accordionGallery/AccordionGallery";
import Description from "@/components/common/description/Description";
import SectionHeading from "@/components/common/sectionHeading/SectionHeading";
import projectsData from "@/dataManager/projects/projects.json";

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
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-brand-ink px-5 py-20 sm:px-8 sm:py-24 lg:min-h-[100svh] lg:snap-start lg:snap-always lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/images/projects/dots.jpg')] bg-left-top bg-repeat opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,transparent_0%,rgba(5,7,13,0.2)_30%,rgba(5,7,13,0.88)_72%,#05070d_100%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            as="h2"
            id="projects-heading"
            text="The Solved Problems"
            className="mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[0.98] tracking-[-0.04em] text-brand-white"
          />
          <Description
            text="A few products I’ve built across full-stack development, AI-powered experiences, and practical user-focused interfaces."
            className="mx-auto mt-5 max-w-xl text-sm leading-6 text-brand-white/68 sm:text-base"
          />
        </div>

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

        <p className="mt-5 text-center font-sans text-sm text-brand-sky/60">
          Hover or tap a project to explore it.
        </p>
      </div>
    </section>
  );
}
