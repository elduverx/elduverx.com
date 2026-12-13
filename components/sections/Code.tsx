import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { codeRepos } from "@/content/code";
import { site } from "@/content/site";
import { formatMonthYear, type L, type Lang } from "@/lib/i18n";
import { Line } from "@/components/ui/Line";

const copy: L<{ chapter: string; l1: string; l2: ReactNode; lede: string; all: string; since: string }> = {
  es: {
    chapter: "Código abierto",
    l1: "Lo que se",
    l2: (
      <>
        puede <em>leer</em>.
      </>
    ),
    lede: "Parte de mi trabajo en Swift está en GitHub, a la vista. Apps completas, no solo ejercicios.",
    all: "Ver todos los repositorios",
    since: "desde",
  },
  en: {
    chapter: "Open source",
    l1: "What you",
    l2: (
      <>
        can <em>read</em>.
      </>
    ),
    lede: "Part of my Swift work is on GitHub, in plain sight. Complete apps, not just exercises.",
    all: "See all repositories",
    since: "since",
  },
};

export function Code({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section className="code" id="codigo">
      <div className="web-intro">
        <p className="chapter" data-reveal>
          <span>06</span> {t.chapter}
        </p>
        <h2 className="display" data-lines>
          <Line>{t.l1}</Line>
          <Line>{t.l2}</Line>
        </h2>
        <p className="lede" data-reveal>
          {t.lede}
        </p>
        <a className="text-link" data-reveal href={site.links.github} target="_blank" rel="noreferrer">
          {t.all} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <ul className="rows" data-stagger>
        {codeRepos.map((repo, i) => (
          <li key={repo.name}>
            <a className="row" href={repo.url} target="_blank" rel="noreferrer">
              <span className="row-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="row-main">
                <span className="row-name">{repo.title}</span>
                <span className="row-desc">{repo.description[lang]}</span>
              </span>
              <span className="row-meta">
                <span className="row-domain">github.com/elduverx/{repo.name}</span>
                <span className="row-stack">
                  {repo.tags[lang].join(" · ")} · {t.since} {formatMonthYear(repo.created, lang)}
                </span>
              </span>
              <ArrowUpRight className="row-arrow" size={22} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
