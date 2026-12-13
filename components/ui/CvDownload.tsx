import { Download } from "lucide-react";

import { cvFiles, cvUpdated } from "@/content/cv";

/** Descarga del CV en español e inglés. `card` lleva título; `inline` solo los botones. */
export function CvDownload({ variant = "card" }: { variant?: "card" | "inline" }) {
  const buttons = cvFiles.map((file, i) => (
    <a
      key={file.lang}
      className={`btn ${i === 0 ? "btn-lime" : "btn-ghost"}`}
      href={file.href}
      download={file.download}
      hrefLang={file.lang}
      data-magnetic
    >
      <Download size={16} aria-hidden="true" />
      CV en {file.label}
      <span className="cv-size">PDF · {file.size}</span>
    </a>
  ));

  if (variant === "inline") return <>{buttons}</>;

  return (
    <aside className="cv-card" aria-label="Descargar currículum" data-reveal>
      <div>
        <p className="cv-kicker">Currículum</p>
        <h3 className="cv-title">Descarga mi CV</h3>
        <p className="cv-note">Actualizado en {cvUpdated} · en español y en inglés</p>
      </div>
      <div className="cv-actions">{buttons}</div>
    </aside>
  );
}
