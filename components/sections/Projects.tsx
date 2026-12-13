import Image from "next/image";

import { projects } from "@/content/projects";
import { Line } from "@/components/ui/Line";

export function Projects() {
  return (
    <section className="projects" id="proyectos">
      <div className="projects-head">
        <div>
          <p className="chapter" data-reveal>
            <span>05</span> Más allá del teléfono
          </p>
          <h2 className="display" data-lines>
            <Line>Cada idea</Line>
            <Line>
              elige su <em>propio mundo</em>.
            </Line>
          </h2>
        </div>
        <p className="lede" data-reveal>
          De revisar contratos a explorar galaxias: la plataforma y la tecnología responden a lo que
          necesita cada producto.
        </p>
      </div>

      <div className="cards" data-stagger>
        {projects.map((project, i) => (
          <article className="card" data-tilt key={project.name}>
            <div className="card-media">
              <Image
                src={project.image}
                alt={`${project.name}, proyecto para ${project.platform}`}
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
              <p className="card-desc">{project.description}</p>
              <ul className="tags">
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
