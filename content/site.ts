/** Datos globales del sitio: se usan en metadatos, cabecera, pie y páginas legales. */
export const site = {
  name: "Duverney Muriel",
  initials: "DM",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://elduverx.com").replace(/\/+$/, ""),
  locale: "es_ES",
  title: "Duverney Muriel — Apps iOS y productos digitales",
  siteName: "Duverney Muriel — Desarrollador iOS",
  description:
    "Soy Duverney Muriel, desarrollador iOS independiente. Diseño, desarrollo y publico apps para iPhone con Swift y SwiftUI.",
  shortDescription: "Desarrollador iOS independiente. Apps para iPhone, hechas con Swift y SwiftUI.",
  keywords: ["Desarrollador iOS", "Swift", "SwiftUI", "Apps iPhone", "App Store", "Duverney Muriel"],
  email: "desarrollador@elduverx.com",
  links: {
    github: "https://github.com/elduverx",
    linkedin: "https://www.linkedin.com/in/duverney-muriel-swift-developer/",
    appStore: "https://apps.apple.com/es/developer/duverney-muriel/id1861505676",
  },
  nav: [
    { label: "Apps", href: "/#apps" },
    { label: "Proyectos", href: "/#proyectos" },
    { label: "Sobre mí", href: "/#sobre-mi" },
  ],
} as const;
