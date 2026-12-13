import type { Metadata } from "next";
import { notFound } from "next/navigation";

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
import { homePath, isLang } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};

  return {
    alternates: {
      canonical: homePath(lang),
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
  };
}

export default async function Home({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <>
      <Loader />
      <StageLoader lang={lang} />
      <SiteHeader lang={lang} />
      <main>
        <Hero lang={lang} />
        <WebChapter lang={lang} />
        <Leap lang={lang} />
        <Apps lang={lang} />
        <Catalog lang={lang} />
        <Projects lang={lang} />
        <Code lang={lang} />
        <About lang={lang} />
        <Contact lang={lang} />
      </main>
      <SiteFooter lang={lang} />
      <Motion />
    </>
  );
}
