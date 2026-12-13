import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { developer, storeApps, storeUpdatedAt } from "@/content/store";
import { formatDate, type L, type Lang } from "@/lib/i18n";
import { Line } from "@/components/ui/Line";

const copy: L<{
  chapter: string;
  l1: (n: number) => string;
  l2: ReactNode;
  lede: string;
  profile: string;
  icon: (name: string) => string;
  note: (date: string) => string;
}> = {
  es: {
    chapter: "En la App Store",
    l1: (n) => `${n} apps,`,
    l2: (
      <>
        un solo <em>perfil</em>.
      </>
    ),
    lede: "Todas las apps publicadas con mi cuenta de desarrollador de Apple, de juegos y utilidades para el reloj a herramientas para profesionales.",
    profile: "Ver mi perfil de desarrollador",
    icon: (name) => `Icono de ${name}`,
    note: (date) => `Datos de la App Store de España · actualizados el ${date}`,
  },
  en: {
    chapter: "On the App Store",
    l1: (n) => `${n} apps,`,
    l2: (
      <>
        one <em>profile</em>.
      </>
    ),
    lede: "Every app published under my Apple developer account, from games and Apple Watch utilities to tools for professionals.",
    profile: "View my developer profile",
    icon: (name) => `${name} app icon`,
    note: (date) => `Data from the Spanish App Store · updated ${date}`,
  },
};

export function Catalog({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const total = storeApps.length;

  return (
    <section className="catalog" id="catalogo">
      <div className="catalog-head">
        <div>
          <p className="chapter" data-reveal>
            <span>04</span> {t.chapter}
          </p>
          <h2 className="display" data-lines>
            <Line>{t.l1(total)}</Line>
            <Line>{t.l2}</Line>
          </h2>
        </div>

        <div className="catalog-side">
          <p className="lede" data-reveal>
            {t.lede}
          </p>
          <a className="btn btn-lime" href={developer.url} target="_blank" rel="noreferrer" data-reveal data-magnetic>
            {t.profile} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <ul className="catalog-grid" data-stagger>
        {storeApps.map((app) => (
          <li key={app.id}>
            <a className="tile" href={app.url} target="_blank" rel="noreferrer">
              <Image className="tile-icon" src={app.icon} alt={t.icon(app.name)} width={144} height={144} />
              <span className="tile-body">
                <span className="tile-name">{app.name}</span>
                <span className="tile-cat">{app.category[lang]}</span>
                <span className="tile-desc">{app.description[lang]}</span>
              </span>
              <span className={`tile-price${app.isFree ? "" : " paid"}`}>{app.price[lang]}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="catalog-note">{t.note(formatDate(storeUpdatedAt, lang))}</p>
    </section>
  );
}
