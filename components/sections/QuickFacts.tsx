import { ArrowUpRight } from "lucide-react";

import { facts } from "@/content/skills";
import { site } from "@/content/site";

export function QuickFacts() {
  return (
    <section className="quick-facts" aria-label="Resumen">
      {facts.map((fact) => (
        <div className="fact" key={fact.value}>
          <span className="fact-number">{fact.value}</span>
          <span className="fact-label">{fact.label}</span>
        </div>
      ))}
      <a className="facts-link" href={site.links.github} target="_blank" rel="noreferrer">
        Explora mi código <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
