import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import type { AppEntry } from "@/content/apps";

export function AppCard({ app }: { app: AppEntry }) {
  return (
    <a
      className={`app-card app-card-${app.tone}`}
      href={app.link}
      target="_blank"
      rel="noreferrer"
    >
      <div className="app-art">
        <Image src={app.image} alt={`${app.title}, icono de la app`} width={340} height={340} />
        <span className="app-art-link">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="app-card-copy">
        <div className="app-category">{app.category}</div>
        <div className="app-title-row">
          <h3>{app.title}</h3>
          <span className="get-button">Ver app</span>
        </div>
        <p>{app.description}</p>
      </div>
    </a>
  );
}
