import type { L } from "@/lib/i18n";

export interface AppEntry {
  id: string;
  title: string;
  category: L;
  description: L;
  /** Icono cuadrado de la app. */
  image: string;
  link: string;
  /** Colores de la pantalla de inicio que se dibuja en el iPhone 3D. */
  screen: { base: string; glow: string };
}

/** Apps publicadas que se enseñan en el iPhone 3D. */
export const apps: AppEntry[] = [
  {
    id: "kova-fit",
    title: "Kova Fit",
    category: {
      es: "Salud y forma física · iPhone + Apple Watch",
      en: "Health & fitness · iPhone + Apple Watch",
    },
    description: {
      es: "Rutinas y progreso en el gimnasio, con entrenamientos también desde el Apple Watch.",
      en: "Workouts and progress at the gym, with training from your Apple Watch too.",
    },
    image: "/apps/kova-fit-icon.jpg",
    link: "https://apps.apple.com/es/app/kova-fit-gimnasio-ia-y-watch/id6761272248",
    screen: { base: "#0d0705", glow: "#e2561a" },
  },
  {
    id: "chispa",
    title: "Chispa",
    category: { es: "Juego · iPhone + Apple Watch", en: "Game · iPhone + Apple Watch" },
    description: {
      es: "Una mascota virtual para cuidar, jugar y llevar contigo en la muñeca.",
      en: "A virtual pet to care for, play with and wear on your wrist.",
    },
    image: "/apps/chispa-icon.jpg",
    link: "https://apps.apple.com/es/app/chispa-mascota-del-reloj/id6838738848",
    screen: { base: "#0b1220", glow: "#3fa7c9" },
  },
  {
    id: "duvy",
    title: "Duvy",
    category: { es: "Finanzas · iPhone", en: "Finance · iPhone" },
    description: {
      es: "Una forma sencilla de controlar cobros pendientes, gastos y ahorro.",
      en: "A simple way to keep track of pending payments, expenses and savings.",
    },
    image: "/apps/duvy-icon.jpg",
    link: "https://apps.apple.com/es/app/duvy/id6759988380",
    screen: { base: "#070d1c", glow: "#3d6bff" },
  },
  {
    id: "hazte-viral",
    title: "Hazte Viral",
    category: { es: "Foto y vídeo · iPhone", en: "Photo & video · iPhone" },
    description: {
      es: "Analiza vídeos con IA y convierte ideas en guiones listos para grabar.",
      en: "Analyze videos with AI and turn ideas into scripts ready to record.",
    },
    image: "/apps/hazte-viral-icon.jpg",
    link: "https://apps.apple.com/es/app/hazte-viral/id6757550253",
    screen: { base: "#170720", glow: "#e0359b" },
  },
];
