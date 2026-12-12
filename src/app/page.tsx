import About from "@/components/pages/about/About";
import ContactSection from "@/components/pages/contact/ContactSection";
import Hero from "@/components/pages/hero/Hero";
import Navbar from "@/components/pages/navbar/Navbar";
import Projects from "@/components/pages/projects/Projects";
import Skills from "@/components/pages/skills/Skills";

export default function Home() {
  return (
    <main className="bg-brand-ink">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ContactSection />
    </main>
  );
}
