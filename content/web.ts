export interface WebProject {
  name: string;
  domain: string;
  description: string;
  stack: string[];
}

const base = ["Next.js", "TypeScript", "Tailwind", "GSAP"];

/** Webs en producción (las que siguen online). */
export const webProjects: WebProject[] = [
  {
    name: "Diva Estética",
    domain: "divaestetica.es",
    description: "Web corporativa de estética con identidad visual cuidada y recorrido comercial optimizado.",
    stack: base,
  },
  {
    name: "Hormigones Valencia",
    domain: "hormigonesvalencia.es",
    description: "Web corporativa para una empresa de hormigones, pensada para posicionamiento local y captación.",
    stack: base,
  },
  {
    name: "Cubiertas Industriales Valencia",
    domain: "cubiertasindustrialesvalencia.com",
    description: "Web industrial orientada a generar solicitudes comerciales y a mostrar casos de trabajo.",
    stack: base,
  },
  {
    name: "Comforta",
    domain: "comforta.es",
    description: "Página de marca y servicios para comunicar valor y aumentar los contactos cualificados.",
    stack: base,
  },
  {
    name: "Solar Energy",
    domain: "solarenergy.app",
    description: "Landing de energía solar con mensaje directo, estructura responsive y objetivo comercial.",
    stack: base,
  },
  {
    name: "Scrum Growth",
    domain: "scrumgrowth.com",
    description: "Sitio de consultoría de crecimiento con propuesta de valor clara y enfoque en conversión.",
    stack: base,
  },
  {
    name: "Gracia Masajes",
    domain: "masajes-eight.vercel.app",
    description: "Web profesional para un centro de estética, optimizada para captar clientes y reservas.",
    stack: base,
  },
  {
    name: "iPhone 15 Pro",
    domain: "iphone-psi-two.vercel.app",
    description: "Recreación premium de producto con animaciones 3D y una experiencia visual de alto impacto.",
    stack: ["Next.js", "Three.js", "GSAP"],
  },
];
