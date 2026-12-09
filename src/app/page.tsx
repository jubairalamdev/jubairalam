import Hero from "@/components/pages/hero/Hero";
import Projects from "@/components/pages/projects/Projects";
import Skills from "@/components/pages/skills/Skills";

export default function Home() {
  return (
    <main className="bg-brand-ink">
      <Hero />
      <Skills />
      <Projects />
    </main>
  );
}
