export type AppTone = "mint" | "lavender" | "sky" | "rose";

export interface AppEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  tone: AppTone;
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
    tone: "mint",
  },
  {
    id: "chispa",
    title: "Chispa",
    category: "Juego · iPhone + Apple Watch",
    description: "Una mascota virtual para cuidar, jugar y llevar contigo en la muñeca.",
    image: "/apps/chispa-icon.jpg",
    link: "https://apps.apple.com/es/app/chispa-mascota-del-reloj/id6838738848",
    tone: "lavender",
  },
  {
    id: "duvy",
    title: "Duvy",
    category: "Finanzas · iPhone",
    description: "Una forma sencilla de controlar cobros pendientes, gastos y ahorro.",
    image: "/apps/duvy-icon.jpg",
    link: "https://apps.apple.com/es/app/duvy/id6759988380",
    tone: "sky",
  },
  {
    id: "hazte-viral",
    title: "Hazte Viral",
    category: "Foto y vídeo · iPhone",
    description: "Analiza vídeos con IA y convierte ideas en guiones listos para grabar.",
    image: "/apps/hazte-viral-icon.jpg",
    link: "https://apps.apple.com/es/app/hazte-viral/id6757550253",
    tone: "rose",
  },
];

const kovaFit = apps.find((app) => app.id === "kova-fit")!;

/** App destacada en la portada. */
export const spotlight = {
  name: kovaFit.title,
  kicker: "SALUD · IPHONE + APPLE WATCH",
  tagline: "Tu gimnasio, también en la muñeca.",
  poster: "/apps/kova-fit-poster.jpg",
  posterAlt: "Kova Fit, app de entrenamiento para iPhone y Apple Watch",
  link: kovaFit.link,
};
