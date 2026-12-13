export interface Project {
  name: string;
  platform: string;
  description: string;
  image: string;
  /** Punto de la imagen que debe quedar visible al recortarla (CSS object-position). */
  focus: string;
  technologies: string[];
}

/** Proyectos destacados (no siempre publicados en la App Store). */
export const projects: Project[] = [
  {
    name: "Tipson Audit",
    platform: "iPhone · iPad",
    description: "Revisa contratos con IA: escanea o importa un PDF y entiende mejor sus cláusulas y riesgos.",
    image: "/apps/tipson-audit.jpg",
    focus: "78% 50%",
    technologies: ["SwiftUI", "VisionKit", "PDFKit", "StoreKit 2"],
  },
  {
    name: "NOVA RIFT",
    platform: "Apple Vision Pro",
    description: "Combate espacial inmersivo con naves 3D, portales y control por gestos.",
    image: "/apps/nova-rift.jpg",
    focus: "62% 50%",
    technologies: ["visionOS", "RealityKit", "ARKit", "Metal"],
  },
  {
    name: "Horda Neón",
    platform: "iPhone · iPad · Mac · Apple TV · Watch",
    description: "Un roguelite de acción con un núcleo de juego compartido entre plataformas Apple.",
    image: "/apps/horda-neon.jpg",
    focus: "50% 50%",
    technologies: ["Swift", "SpriteKit", "GameController", "watchOS"],
  },
];
