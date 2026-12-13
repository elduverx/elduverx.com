import { ArrowUpRight, Code2, Globe2, Smartphone } from "lucide-react";

import { site } from "@/content/site";
import { skills } from "@/content/skills";

export function About() {
  return (
    <section className="about-section content-section" id="sobre-mi">
      <div className="about-intro">
        <p className="eyebrow">HOLA, SOY DUVERNEY</p>
        <h2>
          Me importa tanto
          <br />
          el <span>cómo funciona</span>
          <br />
          como el cómo se siente.
        </h2>
        <p>
          Soy desarrollador de apps y creador independiente. También he colaborado en productos de
          clientes: me gusta llevar cada idea de principio a fin, cuidar los detalles y aprovechar
          bien cada plataforma.
        </p>
        <a className="text-link" href={site.links.linkedin} target="_blank" rel="noreferrer">
          Conecta conmigo en LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="toolkit-card">
        <div className="toolkit-header">
          <span className="toolkit-icon">
            <Code2 size={20} />
          </span>
          <div>
            <span className="app-category">MI CAJA DE HERRAMIENTAS</span>
            <h3>Desarrollo nativo para Apple.</h3>
          </div>
        </div>
        <p>La tecnología adecuada para construir experiencias útiles, rápidas y listas para publicar.</p>
        <div className="skill-list">
          {skills.map((skill) => (
            <span className="skill-chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
        <div className="toolkit-footer">
          <span>
            <Smartphone size={15} /> Apps nativas
          </span>
          <span>
            <Globe2 size={15} /> Web moderna
          </span>
        </div>
      </div>
    </section>
  );
}
