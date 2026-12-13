import Image from "next/image";

import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="project-image">
        <Image
          src={project.image}
          alt={`${project.name}, proyecto para ${project.platform}`}
          width={720}
          height={460}
        />
      </div>
      <div className="project-copy">
        <div>
          <span className="app-category">{project.platform}</span>
          <h3>{project.name}</h3>
        </div>
        <p>{project.description}</p>
      </div>
      <div className="project-tech-list">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
    </article>
  );
}
