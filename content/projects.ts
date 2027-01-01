import type { L } from "@/lib/i18n";

export interface Project {
  name: string;
  platform: string;
  description: L;
  image: string;
  /** Punto de la imagen que debe quedar visible al recortarla (CSS object-position). */
  focus: string;
  technologies: string[];
  /** Ficha en la App Store. */
  link: string;
}

/** Proyectos destacados, los tres publicados en la App Store. */
export const projects: Project[] = [
  {
    name: "Tipson: Revisar Contratos IA",
    platform: "iPhone · iPad",
    description: {
      es: "Revisa contratos con IA: escanea o importa un PDF y entiende mejor sus cláusulas y riesgos.",
      en: "Review contracts with AI: scan or import a PDF and better understand its clauses and risks.",
    },
    image: "/apps/tipson-contratos.jpg",
    focus: "50% 30%",
    technologies: ["SwiftUI", "VisionKit", "PDFKit", "StoreKit 2"],
    link: "https://apps.apple.com/es/app/tipson-revisar-contratos-ia/id6810409689",
  },
  {
    name: "NOVA RIFT",
    platform: "Apple Vision Pro",
    description: {
      es: "Combate espacial inmersivo con naves 3D, portales y control por gestos.",
      en: "Immersive space combat with 3D ships, portals and gesture control.",
    },
    image: "/apps/nova-rift.jpg",
    focus: "62% 50%",
    technologies: ["visionOS", "RealityKit", "ARKit", "Metal"],
    link: "https://apps.apple.com/es/app/nova-rift-brecha-espacial/id6839537361",
  },
  {
    name: "Horda Neón",
    platform: "iPhone · iPad · Mac · Apple TV · Watch",
    description: {
      es: "Un roguelite de acción con un núcleo de juego compartido entre plataformas Apple.",
      en: "An action roguelite with a game core shared across Apple platforms.",
    },
    image: "/apps/horda-neon.jpg",
    focus: "50% 50%",
    technologies: ["Swift", "SpriteKit", "GameController", "watchOS"],
    link: "https://apps.apple.com/es/app/horde-ne%C3%B3n-survivor-roguelite/id6823958219",
  },
];
