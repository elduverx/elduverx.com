import { statSync } from "node:fs";
import { join } from "node:path";

export interface CvFile {
  lang: "es" | "en";
  label: string;
  href: string;
  /** Nombre con el que se guarda el archivo al descargarlo. */
  download: string;
  /** Tamaño legible, calculado al compilar. */
  size: string;
}

const kb = (file: string) => `${Math.round(statSync(join(process.cwd(), "public", file)).size / 1024)} KB`;

/** Fecha en que se generó el CV de public/cv (cámbiala al sustituir los PDF). */
export const cvUpdated = "dic 2026";

export const cvFiles: CvFile[] = [
  {
    lang: "es",
    label: "Español",
    href: "/cv/Duverney-Muriel-CV-ES.pdf",
    download: "CV Duverney Muriel - Ingeniero iOS (ES).pdf",
    size: kb("cv/Duverney-Muriel-CV-ES.pdf"),
  },
  {
    lang: "en",
    label: "English",
    href: "/cv/Duverney-Muriel-CV-EN.pdf",
    download: "CV Duverney Muriel - iOS Engineer (EN).pdf",
    size: kb("cv/Duverney-Muriel-CV-EN.pdf"),
  },
];
