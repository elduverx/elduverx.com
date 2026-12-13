import { Download } from "lucide-react";

import { cvFor, cvUpdated } from "@/content/cv";
import type { L, Lang } from "@/lib/i18n";

const copy: L<{ aria: string; kicker: string; title: string; note: (date: string) => string }> = {
  es: {
    aria: "Descargar currículum",
    kicker: "Currículum",
    title: "Descarga mi CV",
    note: (date) => `Actualizado en ${date} · en español y en inglés`,
  },
  en: {
    aria: "Download résumé",
    kicker: "Résumé",
    title: "Download my CV",
    note: (date) => `Updated ${date} · in English and Spanish`,
  },
};

/** Descarga del CV. `card` lleva título; `inline` solo los botones. El del idioma actual va primero. */
export function CvDownload({ lang, variant = "card" }: { lang: Lang; variant?: "card" | "inline" }) {
  const t = copy[lang];

  const buttons = cvFor(lang).map((file, i) => (
    <a
      key={file.lang}
      className={`btn ${i === 0 ? "btn-lime" : "btn-ghost"}`}
      href={file.href}
      download={file.download}
      hrefLang={file.lang}
      data-magnetic
    >
      <Download size={16} aria-hidden="true" />
      {file.label[lang]}
      <span className="cv-size">PDF · {file.size}</span>
    </a>
  ));

  if (variant === "inline") return <>{buttons}</>;

  return (
    <aside className="cv-card" aria-label={t.aria} data-reveal>
      <div>
        <p className="cv-kicker">{t.kicker}</p>
        <h3 className="cv-title">{t.title}</h3>
        <p className="cv-note">{t.note(cvUpdated[lang])}</p>
      </div>
      <div className="cv-actions">{buttons}</div>
    </aside>
  );
}
