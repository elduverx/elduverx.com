import { statSync } from "node:fs";
import { join } from "node:path";

import type { L } from "@/lib/i18n";

export interface CvFile {
  lang: "es" | "en";
  /** Texto del botón en cada idioma de la web. */
  label: L;
  href: string;
  /** Nombre con el que se guarda el archivo al descargarlo. */
  download: string;
  /** Tamaño legible, calculado al compilar. */
  size: string;
}

const kb = (file: string) => `${Math.round(statSync(join(process.cwd(), "public", file)).size / 1024)} KB`;

/** Fecha en que se generó el CV de public/cv (cámbiala al sustituir los PDF). */
export const cvUpdated: L = { es: "dic 2026", en: "Dec 2026" };

export const cvFiles: CvFile[] = [
  {
    lang: "es",
    label: { es: "CV en español", en: "CV in Spanish" },
    href: "/cv/Duverney-Muriel-CV-ES.pdf",
    download: "CV Duverney Muriel - Ingeniero iOS (ES).pdf",
    size: kb("cv/Duverney-Muriel-CV-ES.pdf"),
  },
  {
    lang: "en",
    label: { es: "CV en inglés", en: "CV in English" },
    href: "/cv/Duverney-Muriel-CV-EN.pdf",
    download: "CV Duverney Muriel - iOS Engineer (EN).pdf",
    size: kb("cv/Duverney-Muriel-CV-EN.pdf"),
  },
];

/** Los dos CV con el del idioma actual primero. */
export function cvFor(lang: "es" | "en"): CvFile[] {
  return [...cvFiles].sort((a, b) => Number(b.lang === lang) - Number(a.lang === lang));
}
