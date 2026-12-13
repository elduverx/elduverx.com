import { Apple, ArrowUpRight } from "lucide-react";

import { apps } from "@/content/apps";
import { site } from "@/content/site";
import { AppCard } from "@/components/ui/AppCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Apps() {
  return (
    <section className="apps-section content-section" id="apps">
      <SectionHeading
        eyebrow="PRODUCTOS EN APP STORE"
        intro="Cuatro necesidades cotidianas, convertidas en productos cuidados para el ecosistema Apple."
      >
        Entrenar, cuidar,
        <br />
        <span>ordenar, crear.</span>
      </SectionHeading>

      <div className="app-grid">
        {apps.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>

      <p className="section-footnote">
        <Apple size={14} aria-hidden="true" /> Proyectos propios y de clientes.
        <a className="text-link" href={site.links.appStore} target="_blank" rel="noreferrer">
          Ver perfil de App Store <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </p>
    </section>
  );
}
