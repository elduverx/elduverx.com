import { ArrowUpRight } from "lucide-react";

import { apps } from "@/content/apps";
import { site } from "@/content/site";

export function Apps() {
  const total = String(apps.length).padStart(2, "0");

  return (
    <section className="apps" id="apps">
      <h2 className="sr-only">Apps publicadas en la App Store</h2>

      <div className="apps-head">
        <p className="chapter">
          <span>03</span> Ahora
        </p>
        <p className="apps-count" aria-hidden="true">
          <b data-apps-index>01</b> / {total}
        </p>
      </div>

      <div className="apps-panels">
        {apps.map((app, i) => (
          <article className="app-panel" data-app-panel data-glow={app.screen.glow} key={app.id}>
            <p className="app-index">
              {String(i + 1).padStart(2, "0")} · {app.category}
            </p>
            <h3 className="app-name">{app.title}</h3>
            <p className="app-desc">{app.description}</p>
            <a className="btn btn-lime" href={app.link} target="_blank" rel="noreferrer" data-magnetic>
              Ver en App Store <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      <div className="apps-foot">
        <span className="apps-ticks" aria-hidden="true">
          {apps.map((app) => (
            <i key={app.id} data-app-tick />
          ))}
        </span>
        <a className="text-link" href={site.links.appStore} target="_blank" rel="noreferrer">
          Todas mis apps en la App Store <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
