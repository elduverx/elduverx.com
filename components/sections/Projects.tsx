import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section className="projects-section content-section" id="proyectos">
      <SectionHeading
        eyebrow="PROYECTOS DESTACADOS"
        intro="De revisar contratos a explorar galaxias: la plataforma y la tecnología responden a lo que necesita cada producto."
      >
        Cada idea
        <br />
        <span>elige su propio mundo.</span>
      </SectionHeading>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
