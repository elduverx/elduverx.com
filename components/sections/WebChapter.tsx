import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { webProjects } from "@/content/web";
import type { L, Lang } from "@/lib/i18n";
import { Line } from "@/components/ui/Line";

const copy: L<{ chapter: string; l1: ReactNode; l2: ReactNode; lede: string }> = {
  es: {
    chapter: "Antes",
    l1: "Primero fue",
    l2: (
      <>
        la <em>web</em>.
      </>
    ),
    lede: "Mi primer oficio fueron las páginas web: sitios para negocios reales, de la abogacía y la estética al transporte y la construcción. Hechos con Next.js para que carguen rápido y se encuentren en Google. Y al final de la lista, la web de mi estudio de apps.",
  },
  en: {
    chapter: "Before",
    l1: "First came",
    l2: (
      <>
        the <em>web</em>.
      </>
    ),
    lede: "My first trade was websites: sites for real businesses, from law and aesthetics to transport and construction. Built with Next.js so they load fast and can be found on Google. And at the end of the list, the website of my app studio.",
  },
};

export function WebChapter({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section className="web" id="web">
      <div className="web-intro">
        <p className="chapter" data-reveal>
          <span>01</span> {t.chapter}
        </p>
        <h2 className="display" data-lines>
          <Line>{t.l1}</Line>
          <Line>{t.l2}</Line>
        </h2>
        <p className="lede" data-reveal>
          {t.lede}
        </p>
      </div>

      <ul className="rows" data-stagger>
        {webProjects.map((project, i) => (
          <li key={project.domain}>
            <a className="row" href={`https://${project.domain}`} target="_blank" rel="noreferrer">
              <span className="row-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="row-main">
                <span className="row-name">{project.name}</span>
                <span className="row-desc">{project.description[lang]}</span>
              </span>
              <span className="row-meta">
                <span className="row-domain">{project.domain}</span>
                <span className="row-stack">{[project.sector[lang], ...project.stack].join(" · ")}</span>
              </span>
              <ArrowUpRight className="row-arrow" size={22} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
