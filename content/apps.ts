export interface AppEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  /** Icono cuadrado de la app. */
  image: string;
  link: string;
  /** Colores de la pantalla de inicio que se dibuja en el iPhone 3D. */
  screen: { base: string; glow: string };
}

/** Apps publicadas en la App Store. */
export const apps: AppEntry[] = [
  {
    id: "kova-fit",
    title: "Kova Fit",
    category: "Salud y forma física · iPhone + Apple Watch",
    description: "Rutinas y progreso en el gimnasio, con entrenamientos también desde el Apple Watch.",
    image: "/apps/kova-fit-icon.jpg",
    link: "https://apps.apple.com/es/app/kova-fit-gimnasio-ia-y-watch/id6761272248",
    screen: { base: "#0d0705", glow: "#e2561a" },
  },
  {
    id: "chispa",
    title: "Chispa",
    category: "Juego · iPhone + Apple Watch",
    description: "Una mascota virtual para cuidar, jugar y llevar contigo en la muñeca.",
    image: "/apps/chispa-icon.jpg",
    link: "https://apps.apple.com/es/app/chispa-mascota-del-reloj/id6838738848",
    screen: { base: "#0b1220", glow: "#3fa7c9" },
  },
  {
    id: "duvy",
    title: "Duvy",
    category: "Finanzas · iPhone",
    description: "Una forma sencilla de controlar cobros pendientes, gastos y ahorro.",
    image: "/apps/duvy-icon.jpg",
    link: "https://apps.apple.com/es/app/duvy/id6759988380",
    screen: { base: "#070d1c", glow: "#3d6bff" },
  },
  {
    id: "hazte-viral",
    title: "Hazte Viral",
    category: "Foto y vídeo · iPhone",
    description: "Analiza vídeos con IA y convierte ideas en guiones listos para grabar.",
    image: "/apps/hazte-viral-icon.jpg",
    link: "https://apps.apple.com/es/app/hazte-viral/id6757550253",
    screen: { base: "#170720", glow: "#e0359b" },
  },
];
