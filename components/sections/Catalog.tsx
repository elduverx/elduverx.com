import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { developer, storeApps, storeUpdatedAt } from "@/content/store";
import { formatDate } from "@/content/github";
import { Line } from "@/components/ui/Line";

export function Catalog() {
  const total = storeApps.length;

  return (
    <section className="catalog" id="catalogo">
      <div className="catalog-head">
        <div>
          <p className="chapter" data-reveal>
            <span>04</span> En la App Store
          </p>
          <h2 className="display" data-lines>
            <Line>{total} apps,</Line>
            <Line>
              un solo <em>perfil</em>.
            </Line>
          </h2>
        </div>

        <div className="catalog-side">
          <p className="lede" data-reveal>
            Todas las apps publicadas con mi cuenta de desarrollador de Apple, de juegos y utilidades para el
            reloj a herramientas para profesionales.
          </p>
          <a className="btn btn-lime" href={developer.url} target="_blank" rel="noreferrer" data-reveal data-magnetic>
            Ver mi perfil de desarrollador <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <ul className="catalog-grid" data-stagger>
        {storeApps.map((app) => (
          <li key={app.id}>
            <a className="tile" href={app.url} target="_blank" rel="noreferrer">
              <Image className="tile-icon" src={app.icon} alt={`Icono de ${app.name}`} width={144} height={144} />
              <span className="tile-body">
                <span className="tile-name">{app.name}</span>
                <span className="tile-cat">{app.category}</span>
                <span className="tile-desc">{app.description}</span>
              </span>
              <span className={`tile-price${app.price === "Gratis" ? "" : " paid"}`}>{app.price}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="catalog-note">
        Datos de la App Store de España · actualizados el {formatDate(storeUpdatedAt)}
      </p>
    </section>
  );
}
