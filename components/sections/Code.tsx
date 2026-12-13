import { ArrowUpRight } from "lucide-react";

import { codeRepos } from "@/content/code";
import { formatMonthYear } from "@/content/github";
import { site } from "@/content/site";
import { Line } from "@/components/ui/Line";

export function Code() {
  return (
    <section className="code" id="codigo">
      <div className="web-intro">
        <p className="chapter" data-reveal>
          <span>06</span> Código abierto
        </p>
        <h2 className="display" data-lines>
          <Line>Lo que se</Line>
          <Line>
            puede <em>leer</em>.
          </Line>
        </h2>
        <p className="lede" data-reveal>
          Parte de mi trabajo en Swift está en GitHub, a la vista. Apps completas, no solo ejercicios.
        </p>
        <a className="text-link" data-reveal href={site.links.github} target="_blank" rel="noreferrer">
          Ver todos los repositorios <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <ul className="rows" data-stagger>
        {codeRepos.map((repo, i) => (
          <li key={repo.name}>
            <a className="row" href={repo.url} target="_blank" rel="noreferrer">
              <span className="row-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="row-main">
                <span className="row-name">{repo.title}</span>
                <span className="row-desc">{repo.description}</span>
              </span>
              <span className="row-meta">
                <span className="row-domain">github.com/elduverx/{repo.name}</span>
                <span className="row-stack">
                  {repo.tags.join(" · ")} · desde {formatMonthYear(repo.created)}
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
