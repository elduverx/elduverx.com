import { About } from "@/components/sections/About";
import { Apps } from "@/components/sections/Apps";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { QuickFacts } from "@/components/sections/QuickFacts";

export default function Home() {
  return (
    <main>
      <Hero />
      <QuickFacts />
      <Apps />
      <Projects />
      <About />
      <Contact />
    </main>
  );
}
