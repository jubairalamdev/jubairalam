import About from "@/components/pages/about/About";
import Hero from "@/components/pages/hero/Hero";
import Projects from "@/components/pages/projects/Projects";
import Skills from "@/components/pages/skills/Skills";
import ContactWithGlobe from "@/components/ui/contact-with-globe";

export default function Home() {
  return (
    <main className="bg-brand-ink">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ContactWithGlobe />
    </main>
  );
}
