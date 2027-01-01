import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/content/projects";
import type { L, Lang } from "@/lib/i18n";
import { Line } from "@/components/ui/Line";

const copy: L<{ chapter: string; l1: string; l2: ReactNode; lede: string; open: string; alt: (name: string, platform: string) => string }> = {
  es: {
    chapter: "Más allá del teléfono",
    l1: "Cada idea",
    l2: (
      <>
        elige su <em>propio mundo</em>.
      </>
    ),
    lede: "De revisar contratos a explorar galaxias: la plataforma y la tecnología responden a lo que necesita cada producto.",
    open: "Ver en App Store",
    alt: (name, platform) => `${name}, proyecto para ${platform}`,
  },
  en: {
    chapter: "Beyond the phone",
    l1: "Every idea",
    l2: (
      <>
        picks <em>its own world</em>.
      </>
    ),
    lede: "From reviewing contracts to exploring galaxies: the platform and the technology answer to what each product needs.",
    open: "View on the App Store",
    alt: (name, platform) => `${name}, project for ${platform}`,
  },
};

export function Projects({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section className="projects" id="proyectos">
      <div className="projects-head">
        <div>
          <p className="chapter" data-reveal>
            <span>05</span> {t.chapter}
          </p>
          <h2 className="display" data-lines>
            <Line>{t.l1}</Line>
            <Line>{t.l2}</Line>
          </h2>
        </div>
        <p className="lede" data-reveal>
          {t.lede}
        </p>
      </div>

      <div className="cards" data-stagger>
        {projects.map((project, i) => (
          <article className="card" data-tilt key={project.name}>
            <div className="card-media">
              <Image
                src={project.image}
                alt={t.alt(project.name, project.platform)}
                width={960}
                height={540}
                sizes="(max-width: 900px) 100vw, 33vw"
                style={{ objectPosition: project.focus }}
              />
            </div>
            <div className="card-body">
              <p className="card-platform">
                {String(i + 1).padStart(2, "0")} · {project.platform}
              </p>
              <h3 className="card-title">{project.name}</h3>
              <p className="card-desc">{project.description[lang]}</p>
              <ul className="tags">
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <a className="text-link card-link" href={project.link} target="_blank" rel="noreferrer">
                {t.open} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
