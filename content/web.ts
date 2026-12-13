export interface WebProject {
  name: string;
  domain: string;
  sector: string;
  description: string;
  stack: string[];
}

const next = ["Next.js"];

/**
 * Webs en producción, elegidas entre los proyectos desplegados en Vercel.
 * Descripciones y sectores salen de los propios sitios (comprobados el 13 dic 2026).
 */
export const webProjects: WebProject[] = [
  {
    name: "Comforta",
    domain: "comforta.es",
    sector: "Transporte",
    description: "Traslados privados premium en España: reserva con precio cerrado, recogida en aeropuerto y rutas intercity.",
    stack: next,
  },
  {
    name: "Tapicería Guerrero",
    domain: "rololan.vercel.app",
    sector: "Tapicería",
    description: "Tapicería premium para barcos, coches y toldos: confección a medida y presupuestos por WhatsApp.",
    stack: next,
  },
  {
    name: "Hot Tattoo",
    domain: "hottattoo.es",
    sector: "Tatuajes",
    description: "Estudio de tatuajes en Benetússer con reserva de cita para diseños personalizados.",
    stack: next,
  },
  {
    name: "PV Abogadas",
    domain: "pvabogadas.es",
    sector: "Abogacía",
    description: "Despacho de abogadas de extranjería, laboral y familia, con reserva de cita online.",
    stack: next,
  },
  {
    name: "Hormigones Valencia",
    domain: "hormigonesvalencia.es",
    sector: "Construcción",
    description: "Hormigón pulido, impreso y muros de contención, con presupuesto gratuito en 24 horas.",
    stack: next,
  },
  {
    name: "Angie Nails",
    domain: "angienails.es",
    sector: "Tienda online",
    description: "Tienda de material profesional de manicura con catálogo completo y envío rápido.",
    stack: next,
  },
  {
    name: "MiVet Online",
    domain: "mivet-seven.vercel.app",
    sector: "Veterinaria",
    description: "Consultas veterinarias por videollamada para atender a tu mascota sin salir de casa.",
    stack: next,
  },
  {
    name: "Diva Estética",
    domain: "divaestetica.es",
    sector: "Estética",
    description: "Clínica de estética avanzada en Valencia: botox, ácido hialurónico y rejuvenecimiento facial.",
    stack: next,
  },
  {
    name: "Cerrajería Benetússer",
    domain: "cerrajerialuminiobenetusser.es",
    sector: "Carpintería de aluminio",
    description: "Ventanas, puertas, cerramientos, mamparas y persianas de aluminio a medida.",
    stack: next,
  },
  {
    name: "Swiftcraft",
    domain: "ioscraft.app",
    sector: "Estudio de apps iOS",
    description: "La web de mi estudio de apps para iPhone, iPad, Apple Watch y Vision Pro: presupuesto cerrado, demo semanal y el código a nombre del cliente.",
    stack: [],
  },
];
