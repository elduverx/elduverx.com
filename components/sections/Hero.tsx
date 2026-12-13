import type { ReactNode } from "react";
import { ArrowDown, Download } from "lucide-react";

import { cvFor } from "@/content/cv";
import { site, siteText } from "@/content/site";
import { storeApps } from "@/content/store";
import type { L, Lang } from "@/lib/i18n";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { Line } from "@/components/ui/Line";

interface Copy {
  role: string;
  pre: ReactNode;
  main: ReactNode;
  accent: ReactNode;
  sub: string;
  apps: string;
  count: (n: number) => string;
}

const copy: L<Copy> = {
  es: {
    role: "Desarrollador iOS independiente",
    pre: (
      <>
        Empecé en la <em>web</em>.
      </>
    ),
    main: "Hoy hago",
    accent: (
      <>
        <em>apps</em>.
      </>
    ),
    sub: "Soy Duverney, desarrollador en Valencia. Pasé de crear webs para negocios reales a diseñar, programar y publicar apps nativas para iPhone, Apple Watch y Vision Pro.",
    apps: "Ver mis apps",
    count: (n) => `${n} apps en la App Store`,
  },
  en: {
    role: "Independent iOS developer",
    pre: (
      <>
        I started on the <em>web</em>.
      </>
    ),
    main: "Today I make",
    accent: (
      <>
        <em>apps</em>.
      </>
    ),
    sub: "I'm Duverney, a developer in Valencia. I went from building websites for real businesses to designing, coding and shipping native apps for iPhone, Apple Watch and Vision Pro.",
    apps: "See my apps",
    count: (n) => `${n} apps on the App Store`,
  },
};

export function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const cv = cvFor(lang)[0];

  return (
    <section className="hero" id="inicio" data-lang={lang}>
      <p className="eyebrow" data-intro>
        <span className="dot" />
        {site.name} · {t.role}
      </p>

      <h1 className="hero-title">
        <Line className="hero-pre">{t.pre}</Line>
        <Line className="hero-main">{t.main}</Line>
        <Line className="hero-main">{t.accent}</Line>
      </h1>

      <div className="hero-bottom">
        <div className="hero-copy" data-intro>
          <p className="hero-sub">{t.sub}</p>
          <div className="hero-actions">
            <a className="btn btn-lime" href="#apps" data-magnetic>
              {t.apps} <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={site.links.github} target="_blank" rel="noreferrer" data-magnetic>
              <GithubIcon /> GitHub
            </a>
            <a className="btn btn-ghost" href={cv.href} download={cv.download} data-magnetic>
              <Download size={16} aria-hidden="true" /> CV
            </a>
          </div>
        </div>

        <div className="hero-meta" data-intro>
          <span>{siteText[lang].location}</span>
          <a className="hero-count" href="#catalogo">
            {t.count(storeApps.length)}
          </a>
          <span>Swift · SwiftUI · watchOS · visionOS</span>
          <span className="scroll-cue">
            Scroll <i />
          </span>
        </div>
      </div>
    </section>
  );
}
