import { ArrowDown, ArrowUpRight } from "lucide-react";

import { apps } from "@/content/apps";
import { storeApps } from "@/content/store";
import type { L, Lang } from "@/lib/i18n";

const copy: L<{ sr: string; chapter: string; open: string; all: (n: number) => string }> = {
  es: {
    sr: "Apps publicadas en la App Store",
    chapter: "Ahora",
    open: "Ver en App Store",
    all: (n) => `Ver las ${n} apps`,
  },
  en: {
    sr: "Apps published on the App Store",
    chapter: "Now",
    open: "View on the App Store",
    all: (n) => `See all ${n} apps`,
  },
};

export function Apps({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const total = String(apps.length).padStart(2, "0");

  return (
    <section className="apps" id="apps">
      <h2 className="sr-only">{t.sr}</h2>

      <div className="apps-head">
        <p className="chapter">
          <span>03</span> {t.chapter}
        </p>
        <p className="apps-count" aria-hidden="true">
          <b data-apps-index>01</b> / {total}
        </p>
      </div>

      <div className="apps-panels">
        {apps.map((app, i) => (
          <article className="app-panel" data-app-panel data-glow={app.screen.glow} key={app.id}>
            <p className="app-index">
              {String(i + 1).padStart(2, "0")} · {app.category[lang]}
            </p>
            <h3 className="app-name">{app.title}</h3>
            <p className="app-desc">{app.description[lang]}</p>
            <a className="btn btn-lime" href={app.link} target="_blank" rel="noreferrer" data-magnetic>
              {t.open} <ArrowUpRight size={17} aria-hidden="true" />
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
        <a className="text-link" href="#catalogo">
          {t.all(storeApps.length)} <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
