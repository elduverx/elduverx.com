import type { L } from "@/lib/i18n";
import { github } from "./github";

/** Datos globales que no dependen del idioma. */
export const site = {
  name: "Duverney Muriel",
  initials: "DM",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://elduverx.com").replace(/\/+$/, ""),
  email: "desarrollador@elduverx.com",
  available: github.hireable,
  links: {
    github: "https://github.com/elduverx",
    linkedin: "https://www.linkedin.com/in/duverney-muriel-swift-developer/",
    appStore: "https://apps.apple.com/es/developer/duverney-muriel/id1861505676",
  },
} as const;

interface SiteText {
  title: string;
  siteName: string;
  description: string;
  shortDescription: string;
  keywords: string[];
  location: string;
  nav: { label: string; id: string }[];
}

/** Textos globales (metadatos, ubicación y navegación) en cada idioma. */
export const siteText: L<SiteText> = {
  es: {
    title: "Duverney Muriel — Apps iOS y productos digitales",
    siteName: "Duverney Muriel — Desarrollador iOS",
    description:
      "Soy Duverney Muriel, desarrollador iOS independiente en Valencia. Empecé en la web y hoy diseño, desarrollo y publico apps nativas para iPhone, Apple Watch y Vision Pro con Swift y SwiftUI.",
    shortDescription: "Desarrollador iOS independiente. Empecé en la web; hoy hago apps nativas con Swift y SwiftUI.",
    keywords: ["Desarrollador iOS", "Swift", "SwiftUI", "Apps iPhone", "App Store", "Valencia", "Duverney Muriel"],
    location: "Valencia, España",
    nav: [
      { label: "Antes", id: "web" },
      { label: "Apps", id: "apps" },
      { label: "Proyectos", id: "proyectos" },
      { label: "Código", id: "codigo" },
      { label: "Sobre mí", id: "sobre-mi" },
    ],
  },
  en: {
    title: "Duverney Muriel — iOS apps and digital products",
    siteName: "Duverney Muriel — iOS Developer",
    description:
      "I'm Duverney Muriel, an independent iOS developer in Valencia, Spain. I started on the web and today I design, build and ship native apps for iPhone, Apple Watch and Vision Pro with Swift and SwiftUI.",
    shortDescription: "Independent iOS developer. I started on the web; today I build native apps with Swift and SwiftUI.",
    keywords: ["iOS developer", "Swift", "SwiftUI", "iPhone apps", "App Store", "Valencia", "Duverney Muriel"],
    location: "Valencia, Spain",
    nav: [
      { label: "Before", id: "web" },
      { label: "Apps", id: "apps" },
      { label: "Projects", id: "proyectos" },
      { label: "Code", id: "codigo" },
      { label: "About", id: "sobre-mi" },
    ],
  },
};
