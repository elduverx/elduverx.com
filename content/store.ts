import snapshot from "./appstore.json";

export interface StoreApp {
  id: string;
  /** Nombre corto para mostrar. */
  name: string;
  category: string;
  price: string;
  description: string;
  icon: string;
  url: string;
  released: string;
}

interface Curated {
  name: string;
  category: string;
  description: string;
  icon: string;
}

/**
 * Textos e iconos de cada app, por id de la App Store. Los datos que cambian
 * (precio, fecha, enlace) vienen de content/appstore.json (`npm run store:sync`).
 */
const curated: Record<string, Curated> = {
  "6843786123": {
    name: "Backswing",
    category: "Deportes",
    description: "Entrena el ritmo de tu swing de golf con tres toques en la muñeca desde el Apple Watch.",
    icon: "/store/backswing.jpg",
  },
  "6843785993": {
    name: "Drawtime",
    category: "Deportes",
    description: "Cronómetro de tiro para Apple Watch: la salida es un toque en la muñeca y el reloj lee cada disparo.",
    icon: "/store/drawtime.jpg",
  },
  "6843785908": {
    name: "Beatwrist",
    category: "Música",
    description: "Un metrónomo que se siente: el Apple Watch marca cada pulso con un toque en la muñeca.",
    icon: "/store/beatwrist.jpg",
  },
  "6843492232": {
    name: "WareTrack",
    category: "Negocios",
    description: "Mapa 3D del almacén con LiDAR para seguir cada palé, pedido y camión en un modelo interactivo.",
    icon: "/store/waretrack.jpg",
  },
  "6840683652": {
    name: "Segunda Nota",
    category: "Productividad",
    description: "Notas de voz desde la muñeca: guarda una idea antes de que se te olvide, sin sacar el iPhone.",
    icon: "/store/segunda-nota.jpg",
  },
  "6840631866": {
    name: "ObraProof",
    category: "Productividad",
    description: "Partes de trabajo para obras y reformas: fotos, notas, firma y PDF en menos de dos minutos.",
    icon: "/store/obraproof.jpg",
  },
  "6840515457": {
    name: "Mover Scan",
    category: "Negocios",
    description: "Presupuestos de mudanza al momento: recorre la casa, arma el inventario y envía el presupuesto.",
    icon: "/store/mover-scan.jpg",
  },
  "6838738848": {
    name: "Chispa",
    category: "Juegos",
    description: "Mascota virtual para iPhone, iPad y Apple Watch: 8 mascotas que coleccionar y 5 habitaciones que decorar.",
    icon: "/store/chispa.jpg",
  },
  "6823958219": {
    name: "Horda Neón",
    category: "Juegos",
    description: "Roguelite de supervivencia: una nave contra una horda de neón que no deja de crecer.",
    icon: "/store/horda-neon.jpg",
  },
  "6804655297": {
    name: "Tipson Scan",
    category: "Finanzas",
    description: "Escanea tickets y facturas para controlar los gastos de autónomos y empresas.",
    icon: "/store/tipson-scan.jpg",
  },
  "6803968773": {
    name: "Comforta",
    category: "Viajes",
    description: "Traslados privados con conductor en Valencia: precio cerrado y seguimiento del chófer en directo.",
    icon: "/store/comforta.jpg",
  },
  "6762443596": {
    name: "DuviTricky",
    category: "Juegos",
    description: "Un tres en raya para despejar la mente.",
    icon: "/store/duvitricky.jpg",
  },
  "6761272248": {
    name: "Kova Fit",
    category: "Salud y forma física",
    description: "Entrenamiento de fuerza para iPhone y Apple Watch, con un agente de IA que crea tus rutinas.",
    icon: "/store/kova-fit.jpg",
  },
  "6759988380": {
    name: "Duvy",
    category: "Negocios",
    description: "Controla cobros pendientes, gastos y ahorro si eres autónomo o profesional independiente.",
    icon: "/store/duvy.jpg",
  },
  "6759974451": {
    name: "Teleprompter",
    category: "Foto y vídeo",
    description: "Lee guiones con fluidez mientras grabas vídeo.",
    icon: "/store/teleprompter.jpg",
  },
  "6759111790": {
    name: "Ordenate",
    category: "Estilo de vida",
    description: "Organiza tu día por categorías y listas, como realmente piensas.",
    icon: "/store/ordenate.jpg",
  },
  "6757550253": {
    name: "Hazte Viral",
    category: "Foto y vídeo",
    description: "Analiza vídeos con IA y convierte ideas en guiones listos para grabar.",
    icon: "/store/hazte-viral.jpg",
  },
};

export const developer = snapshot.developer;
export const storeUpdatedAt = snapshot.generatedAt;

/** Apps del perfil de desarrollador, de la más reciente a la más antigua. */
export const storeApps: StoreApp[] = snapshot.apps
  .filter((app) => app.id in curated)
  .map((app) => ({
    id: app.id,
    price: app.price === "Gratis" ? "Gratis" : app.price,
    url: app.url,
    released: app.released,
    ...curated[app.id],
  }));
