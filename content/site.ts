import { github } from "./github";

/** Datos globales del sitio: se usan en metadatos, cabecera, pie y páginas legales. */
export const site = {
  name: "Duverney Muriel",
  initials: "DM",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://elduverx.com").replace(/\/+$/, ""),
  locale: "es_ES",
  title: "Duverney Muriel — Apps iOS y productos digitales",
  siteName: "Duverney Muriel — Desarrollador iOS",
  description:
    "Soy Duverney Muriel, desarrollador iOS independiente en Valencia. Empecé en la web y hoy diseño, desarrollo y publico apps nativas para iPhone, Apple Watch y Vision Pro con Swift y SwiftUI.",
  shortDescription: "Desarrollador iOS independiente. Empecé en la web; hoy hago apps nativas con Swift y SwiftUI.",
  keywords: ["Desarrollador iOS", "Swift", "SwiftUI", "Apps iPhone", "App Store", "Valencia", "Duverney Muriel"],
  email: "desarrollador@elduverx.com",
  location: "Valencia, España",
  available: github.hireable,
  links: {
    github: "https://github.com/elduverx",
    linkedin: "https://www.linkedin.com/in/duverney-muriel-swift-developer/",
    appStore: "https://apps.apple.com/es/developer/duverney-muriel/id1861505676",
  },
  nav: [
    { label: "Antes", href: "/#web" },
    { label: "Apps", href: "/#apps" },
    { label: "Proyectos", href: "/#proyectos" },
    { label: "Código", href: "/#codigo" },
    { label: "Sobre mí", href: "/#sobre-mi" },
  ],
} as const;
