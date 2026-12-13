import type { L } from "@/lib/i18n";

export interface WebProject {
  name: string;
  domain: string;
  sector: L;
  description: L;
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
    sector: { es: "Transporte", en: "Transport" },
    description: {
      es: "Traslados privados premium en España: reserva con precio cerrado, recogida en aeropuerto y rutas intercity.",
      en: "Premium private transfers in Spain: book at a fixed price, with airport pickup and intercity routes.",
    },
    stack: next,
  },
  {
    name: "Tapicería Guerrero",
    domain: "rololan.vercel.app",
    sector: { es: "Tapicería", en: "Upholstery" },
    description: {
      es: "Tapicería premium para barcos, coches y toldos: confección a medida y presupuestos por WhatsApp.",
      en: "Premium upholstery for boats, cars and awnings: made-to-measure work and quotes over WhatsApp.",
    },
    stack: next,
  },
  {
    name: "Hot Tattoo",
    domain: "hottattoo.es",
    sector: { es: "Tatuajes", en: "Tattoo studio" },
    description: {
      es: "Estudio de tatuajes en Benetússer con reserva de cita para diseños personalizados.",
      en: "Tattoo studio in Benetússer with appointment booking for custom designs.",
    },
    stack: next,
  },
  {
    name: "PV Abogadas",
    domain: "pvabogadas.es",
    sector: { es: "Abogacía", en: "Law" },
    description: {
      es: "Despacho de abogadas de extranjería, laboral y familia, con reserva de cita online.",
      en: "Law firm specialising in immigration, employment and family law, with online appointment booking.",
    },
    stack: next,
  },
  {
    name: "Hormigones Valencia",
    domain: "hormigonesvalencia.es",
    sector: { es: "Construcción", en: "Construction" },
    description: {
      es: "Hormigón pulido, impreso y muros de contención, con presupuesto gratuito en 24 horas.",
      en: "Polished and stamped concrete and retaining walls, with a free quote within 24 hours.",
    },
    stack: next,
  },
  {
    name: "Angie Nails",
    domain: "angienails.es",
    sector: { es: "Tienda online", en: "Online store" },
    description: {
      es: "Tienda de material profesional de manicura con catálogo completo y envío rápido.",
      en: "Professional manicure supplies store with a full catalogue and fast shipping.",
    },
    stack: next,
  },
  {
    name: "MiVet Online",
    domain: "mivet-seven.vercel.app",
    sector: { es: "Veterinaria", en: "Veterinary" },
    description: {
      es: "Consultas veterinarias por videollamada para atender a tu mascota sin salir de casa.",
      en: "Veterinary video consultations to care for your pet without leaving home.",
    },
    stack: next,
  },
  {
    name: "Diva Estética",
    domain: "divaestetica.es",
    sector: { es: "Estética", en: "Aesthetics" },
    description: {
      es: "Clínica de estética avanzada en Valencia: botox, ácido hialurónico y rejuvenecimiento facial.",
      en: "Advanced aesthetics clinic in Valencia: botox, hyaluronic acid and facial rejuvenation.",
    },
    stack: next,
  },
  {
    name: "Cerrajería Benetússer",
    domain: "cerrajerialuminiobenetusser.es",
    sector: { es: "Carpintería de aluminio", en: "Aluminium joinery" },
    description: {
      es: "Ventanas, puertas, cerramientos, mamparas y persianas de aluminio a medida.",
      en: "Made-to-measure aluminium windows, doors, enclosures, screens and shutters.",
    },
    stack: next,
  },
  {
    name: "Swiftcraft",
    domain: "ioscraft.app",
    sector: { es: "Estudio de apps iOS", en: "iOS app studio" },
    description: {
      es: "La web de mi estudio de apps para iPhone, iPad, Apple Watch y Vision Pro: presupuesto cerrado, demo semanal y el código a nombre del cliente.",
      en: "The website of my studio for iPhone, iPad, Apple Watch and Vision Pro apps: fixed-price quotes, a weekly demo and the code in the client's name.",
    },
    stack: [],
  },
];
