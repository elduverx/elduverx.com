import { ArrowUpRight } from "lucide-react";

import { webProjects } from "@/content/web";
import { Line } from "@/components/ui/Line";

export function WebChapter() {
  return (
    <section className="web" id="web">
      <div className="web-intro">
        <p className="chapter" data-reveal>
          <span>01</span> Antes
        </p>
        <h2 className="display" data-lines>
          <Line>Primero fue</Line>
          <Line>
            la <em>web</em>.
          </Line>
        </h2>
        <p className="lede" data-reveal>
          Mi primer oficio fueron las páginas web: sitios para negocios reales, de la abogacía y la
          estética al transporte y la construcción. Hechos con Next.js para que carguen rápido y se
          encuentren en Google. Y al final de la lista, la web de mi estudio de apps.
        </p>
      </div>

      <ul className="rows" data-stagger>
        {webProjects.map((project, i) => (
          <li key={project.domain}>
            <a className="row" href={`https://${project.domain}`} target="_blank" rel="noreferrer">
              <span className="row-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="row-main">
                <span className="row-name">{project.name}</span>
                <span className="row-desc">{project.description}</span>
              </span>
              <span className="row-meta">
                <span className="row-domain">{project.domain}</span>
                <span className="row-stack">{[project.sector, ...project.stack].join(" · ")}</span>
              </span>
              <ArrowUpRight className="row-arrow" size={22} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
