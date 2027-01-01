import type { L } from "@/lib/i18n";
import snapshot from "./appstore.json";

export interface StoreApp {
  id: string;
  /** Nombre corto para mostrar. */
  name: string;
  category: L;
  /** "Gratis" / "Free" o el precio tal como lo da Apple. */
  price: L;
  isFree: boolean;
  description: L;
  icon: string;
  url: string;
  released: string;
}

interface Curated {
  name: string;
  category: L;
  description: L;
  icon: string;
}

const cat = {
  sports: { es: "Deportes", en: "Sports" },
  music: { es: "Música", en: "Music" },
  business: { es: "Negocios", en: "Business" },
  productivity: { es: "Productividad", en: "Productivity" },
  games: { es: "Juegos", en: "Games" },
  finance: { es: "Finanzas", en: "Finance" },
  travel: { es: "Viajes", en: "Travel" },
  health: { es: "Salud y forma física", en: "Health & fitness" },
  photo: { es: "Foto y vídeo", en: "Photo & video" },
  lifestyle: { es: "Estilo de vida", en: "Lifestyle" },
} satisfies Record<string, L>;

/**
 * Textos e iconos de cada app, por id de la App Store. Los datos que cambian
 * (precio, fecha, enlace) vienen de content/appstore.json (`npm run store:sync`).
 */
const curated: Record<string, Curated> = {
  "6839644517": {
    name: "SetPoint",
    category: cat.sports,
    description: {
      es: "Marcador de pádel y tenis en la muñeca: suma cada punto desde el Apple Watch y guarda el partido en Salud.",
      en: "Padel and tennis scores on your wrist: add every point from Apple Watch and save the match in Health.",
    },
    icon: "/store/setpoint.jpg",
  },
  "6810409689": {
    name: "Tipson: Revisar Contratos IA",
    category: cat.business,
    description: {
      es: "Escanea un contrato y la IA te explica en palabras sencillas qué cláusulas te perjudican.",
      en: "Scan a contract and AI explains in plain words which clauses work against you.",
    },
    icon: "/store/tipson-contratos.jpg",
  },
  "6851377145": {
    name: "PulseBlock",
    category: cat.productivity,
    description: {
      es: "Convierte tu rutina en una cadena de alarmas que te lleva de un paso al siguiente.",
      en: "Turns your routine into a chain of alarms that moves you from one step to the next.",
    },
    icon: "/store/pulseblock.jpg",
  },
  "6850402820": {
    name: "Corona de Ceniza",
    category: cat.games,
    description: {
      es: "Rol y acción en mazmorras que cambian en cada partida, sin anuncios ni conexión.",
      en: "An action RPG in dungeons that change every run, with no ads and fully offline.",
    },
    icon: "/store/corona-de-ceniza.jpg",
  },
  "6850410592": {
    name: "Blodizio",
    category: cat.games,
    description: {
      es: "Batallas de trompos en 3D: lanza con un gesto en el iPhone o con un tirón de muñeca en el Apple Watch.",
      en: "3D spinning-top battles: launch with a gesture on iPhone or a flick of the wrist on Apple Watch.",
    },
    icon: "/store/blodizio.jpg",
  },
  "6839537361": {
    name: "NOVA RIFT",
    category: cat.games,
    description: {
      es: "Combate espacial para Apple Vision Pro: un portal se abre en tu salón y pilotas 8 naves en 3D.",
      en: "Space combat for Apple Vision Pro: a portal opens in your living room and you pilot 8 ships in 3D.",
    },
    icon: "/store/nova-rift.jpg",
  },
  "6843786123": {
    name: "Backswing",
    category: cat.sports,
    description: {
      es: "Entrena el ritmo de tu swing de golf con tres toques en la muñeca desde el Apple Watch.",
      en: "Train the rhythm of your golf swing with three taps on your wrist from the Apple Watch.",
    },
    icon: "/store/backswing.jpg",
  },
  "6843785993": {
    name: "Drawtime",
    category: cat.sports,
    description: {
      es: "Cronómetro de tiro para Apple Watch: la salida es un toque en la muñeca y el reloj lee cada disparo.",
      en: "Shot timer for Apple Watch: the start is a tap on your wrist and the watch reads every shot.",
    },
    icon: "/store/drawtime.jpg",
  },
  "6843785908": {
    name: "Beatwrist",
    category: cat.music,
    description: {
      es: "Un metrónomo que se siente: el Apple Watch marca cada pulso con un toque en la muñeca.",
      en: "A metronome you can feel: your Apple Watch taps every beat on your wrist.",
    },
    icon: "/store/beatwrist.jpg",
  },
  "6843492232": {
    name: "WareTrack",
    category: cat.business,
    description: {
      es: "Mapa 3D del almacén con LiDAR para seguir cada palé, pedido y camión en un modelo interactivo.",
      en: "3D warehouse map built with LiDAR to follow every pallet, order and truck on an interactive model.",
    },
    icon: "/store/waretrack.jpg",
  },
  "6840683652": {
    name: "Segunda Nota",
    category: cat.productivity,
    description: {
      es: "Notas de voz desde la muñeca: guarda una idea antes de que se te olvide, sin sacar el iPhone.",
      en: "Voice notes from your wrist: capture an idea before you forget it, without taking out your iPhone.",
    },
    icon: "/store/segunda-nota.jpg",
  },
  "6840631866": {
    name: "ObraProof",
    category: cat.productivity,
    description: {
      es: "Partes de trabajo para obras y reformas: fotos, notas, firma y PDF en menos de dos minutos.",
      en: "Job reports for construction and renovation: photos, notes, signature and PDF in under two minutes.",
    },
    icon: "/store/obraproof-2.jpg",
  },
  "6840515457": {
    name: "Mover Scan",
    category: cat.business,
    description: {
      es: "Presupuestos de mudanza al momento: recorre la casa, arma el inventario y envía el presupuesto.",
      en: "Moving estimates on the spot: walk the house, build the inventory and send the quote.",
    },
    icon: "/store/mover-scan.jpg",
  },
  "6838738848": {
    name: "Chispa",
    category: cat.games,
    description: {
      es: "Mascota virtual para iPhone, iPad y Apple Watch: 8 mascotas que coleccionar y 5 habitaciones que decorar.",
      en: "Virtual pet for iPhone, iPad and Apple Watch: 8 pets to collect and 5 rooms to decorate.",
    },
    icon: "/store/chispa.jpg",
  },
  "6823958219": {
    name: "Horda Neón",
    category: cat.games,
    description: {
      es: "Roguelite de supervivencia: una nave contra una horda de neón que no deja de crecer.",
      en: "Survival roguelite: one ship against a neon horde that never stops growing.",
    },
    icon: "/store/horda-neon.jpg",
  },
  "6804655297": {
    name: "Tipson Scan",
    category: cat.finance,
    description: {
      es: "Escanea tickets y facturas para controlar los gastos de autónomos y empresas.",
      en: "Scan receipts and invoices to keep track of expenses for freelancers and businesses.",
    },
    icon: "/store/tipson-scan.jpg",
  },
  "6803968773": {
    name: "Comforta",
    category: cat.travel,
    description: {
      es: "Traslados privados con conductor en Valencia: precio cerrado y seguimiento del chófer en directo.",
      en: "Private transfers with a driver in Valencia: fixed price and live driver tracking.",
    },
    icon: "/store/comforta.jpg",
  },
  "6762443596": {
    name: "DuviTricky",
    category: cat.games,
    description: {
      es: "Un tres en raya para despejar la mente.",
      en: "A tic-tac-toe game to clear your mind.",
    },
    icon: "/store/duvitricky.jpg",
  },
  "6761272248": {
    name: "Plinto",
    category: cat.health,
    description: {
      es: "Entrenamiento de fuerza para iPhone y Apple Watch, con un agente de IA que crea tus rutinas.",
      en: "Strength training for iPhone and Apple Watch, with an AI agent that builds your routines.",
    },
    icon: "/store/plinto.jpg",
  },
  "6759988380": {
    name: "Duvy",
    category: cat.business,
    description: {
      es: "Controla cobros pendientes, gastos y ahorro si eres autónomo o profesional independiente.",
      en: "Keep track of pending payments, expenses and savings if you are a freelancer or independent professional.",
    },
    icon: "/store/duvy.jpg",
  },
  "6759974451": {
    name: "Teleprompter",
    category: cat.photo,
    description: {
      es: "Lee guiones con fluidez mientras grabas vídeo.",
      en: "Read scripts smoothly while you record video.",
    },
    icon: "/store/teleprompter.jpg",
  },
  "6759111790": {
    name: "Ordenate",
    category: cat.lifestyle,
    description: {
      es: "Organiza tu día por categorías y listas, como realmente piensas.",
      en: "Organize your day by categories and lists, the way you really think.",
    },
    icon: "/store/ordenate.jpg",
  },
  "6757550253": {
    name: "Hazte Viral",
    category: cat.photo,
    description: {
      es: "Analiza vídeos con IA y convierte ideas en guiones listos para grabar.",
      en: "Analyze videos with AI and turn ideas into scripts ready to record.",
    },
    icon: "/store/hazte-viral.jpg",
  },
};

export const developer = snapshot.developer;
export const storeUpdatedAt = snapshot.generatedAt;

/** Apps del perfil de desarrollador, de la más reciente a la más antigua. */
export const storeApps: StoreApp[] = snapshot.apps
  .filter((app) => app.id in curated)
  .map((app) => {
    const isFree = app.price === "Gratis";
    return {
      id: app.id,
      isFree,
      price: { es: app.price, en: isFree ? "Free" : app.price },
      url: app.url,
      released: app.released,
      ...curated[app.id],
    };
  });
