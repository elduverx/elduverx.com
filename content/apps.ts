import type { L } from "@/lib/i18n";

export interface AppEntry {
  id: string;
  title: string;
  category: L;
  description: L;
  link: string;
  /** Captura real de la app (600 px de ancho, proporción del iPhone): se ve en el iPhone 3D. */
  screen: string;
  /** Color de la luz de fondo mientras se enseña la app. */
  glow: string;
}

/** Apps publicadas que se enseñan en el iPhone 3D. */
export const apps: AppEntry[] = [
  {
    id: "plinto",
    title: "Plinto",
    category: { es: "Salud y forma física · iPhone + Apple Watch", en: "Health & fitness · iPhone + Apple Watch" },
    description: {
      es: "Rutinas y progreso en el gimnasio, con entrenamientos también desde el Apple Watch.",
      en: "Workouts and progress at the gym, with training from your Apple Watch too.",
    },
    link: "https://apps.apple.com/es/app/plinto-gimnasio-ia-y-watch/id6761272248",
    screen: "/apps/screens/plinto.webp",
    glow: "#8b3dff",
  },
  {
    id: "setpoint",
    title: "SetPoint",
    category: { es: "Deportes · iPhone + Apple Watch", en: "Sports · iPhone + Apple Watch" },
    description: {
      es: "El marcador de pádel y tenis en la muñeca: suma cada punto sin sacar el iPhone.",
      en: "Padel and tennis scores on your wrist: add every point without taking out your iPhone.",
    },
    link: "https://apps.apple.com/es/app/setpoint/id6839644517",
    screen: "/apps/screens/setpoint.webp",
    glow: "#9be31e",
  },
  {
    id: "chispa",
    title: "Chispa",
    category: { es: "Juego · iPhone + Apple Watch", en: "Game · iPhone + Apple Watch" },
    description: {
      es: "Una mascota virtual para cuidar, jugar y llevar contigo en la muñeca.",
      en: "A virtual pet to care for, play with and wear on your wrist.",
    },
    link: "https://apps.apple.com/es/app/chispa-mascota-del-reloj/id6838738848",
    screen: "/apps/screens/chispa.webp",
    glow: "#3fa7c9",
  },
  {
    id: "waretrack",
    title: "WareTrack",
    category: { es: "Negocios · iPhone", en: "Business · iPhone" },
    description: {
      es: "El almacén escaneado con LiDAR: un mapa 3D para seguir cada palé, pedido y camión.",
      en: "Your warehouse scanned with LiDAR: a 3D map to follow every pallet, order and truck.",
    },
    link: "https://apps.apple.com/es/app/waretrack-almac%C3%A9n-en-3d/id6843492232",
    screen: "/apps/screens/waretrack.webp",
    glow: "#1fa3b8",
  },
  {
    id: "duvy",
    title: "Duvy",
    category: { es: "Finanzas · iPhone", en: "Finance · iPhone" },
    description: {
      es: "Una forma sencilla de controlar cobros pendientes, gastos y ahorro.",
      en: "A simple way to keep track of pending payments, expenses and savings.",
    },
    link: "https://apps.apple.com/es/app/duvy/id6759988380",
    screen: "/apps/screens/duvy.webp",
    glow: "#3d6bff",
  },
  {
    id: "hazte-viral",
    title: "Hazte Viral",
    category: { es: "Foto y vídeo · iPhone", en: "Photo & video · iPhone" },
    description: {
      es: "Analiza vídeos con IA y convierte ideas en guiones listos para grabar.",
      en: "Analyze videos with AI and turn ideas into scripts ready to record.",
    },
    link: "https://apps.apple.com/es/app/hazte-viral/id6757550253",
    screen: "/apps/screens/hazte-viral.webp",
    glow: "#e0359b",
  },
];
