import { Loader } from "@/components/Loader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Motion } from "@/components/motion/Motion";
import { About } from "@/components/sections/About";
import { Apps } from "@/components/sections/Apps";
import { Catalog } from "@/components/sections/Catalog";
import { Code } from "@/components/sections/Code";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Leap } from "@/components/sections/Leap";
import { Projects } from "@/components/sections/Projects";
import { WebChapter } from "@/components/sections/WebChapter";
import { StageLoader } from "@/components/three/StageLoader";

export default function Home() {
  return (
    <>
      <Loader />
      <StageLoader />
      <SiteHeader />
      <main>
        <Hero />
        <WebChapter />
        <Leap />
        <Apps />
        <Catalog />
        <Projects />
        <Code />
        <About />
        <Contact />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
