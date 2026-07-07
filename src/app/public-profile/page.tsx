import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Notes } from "@/components/Notes";
import { Projects } from "@/components/Projects";
import { Roadmap } from "@/components/Roadmap";
import { SiteHeader } from "@/components/SiteHeader";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";

export default function PublicProfilePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <About />
      <Timeline />
      <Skills />
      <Projects />
      <Notes />
      <Roadmap />
      <Contact />
    </main>
  );
}
