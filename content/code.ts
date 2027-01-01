import type { L } from "@/lib/i18n";
import { github } from "./github";

export interface CodeRepo {
  name: string;
  title: string;
  description: L;
  tags: L<string[]>;
  url: string;
  /** Fechas de creación y del último cambio, tomadas de GitHub. */
  created: string;
  pushed: string;
}

const entry = (name: string, title: string, description: L, tags: L<string[]>): CodeRepo => ({
  name,
  title,
  description,
  tags,
  url: github.featured[name].url,
  created: github.featured[name].created,
  pushed: github.featured[name].pushed,
});

/** Repos públicos que merece la pena leer. */
export const codeRepos: CodeRepo[] = [
  entry(
    "XCStringAI",
    "XCStringAI",
    {
      es: "Traduce y revisa los catálogos de textos de Xcode con los modelos de Apple, en el propio Mac: sin claves, sin coste y sin que el texto salga del equipo.",
      en: "Translates and checks Xcode string catalogs with Apple's on-device models: no API keys, no cost and no text leaves your Mac.",
    },
    { es: ["Swift", "Foundation Models"], en: ["Swift", "Foundation Models"] },
  ),
  entry(
    "ihostal",
    "iHostal",
    {
      es: "App inmobiliaria completa hecha en Swift. El código está abierto para estudiarlo y ejecutarlo desde Xcode.",
      en: "A complete real-estate app built in Swift. The code is open so you can study it and run it from Xcode.",
    },
    { es: ["Swift", "Xcode"], en: ["Swift", "Xcode"] },
  ),
  entry(
    "comfortaapp",
    "Comforta",
    {
      es: "App iOS nativa para reservar viajes de larga distancia: tarifas en tiempo real, Sign in with Apple, seguimiento del conductor, pagos y valoraciones.",
      en: "Native iOS app for booking long-distance trips: real-time fares, Sign in with Apple, driver tracking, payments and ratings.",
    },
    { es: ["Swift", "Sign in with Apple", "Pagos"], en: ["Swift", "Sign in with Apple", "Payments"] },
  ),
  entry(
    "ArtAcademy",
    "Art Academy",
    {
      es: "Plataforma educativa para el sector belleza que conecta profesoras certificadas con alumnas de manicura y nail art.",
      en: "Education platform for the beauty industry that connects certified teachers with manicure and nail-art students.",
    },
    { es: ["SwiftUI", "MVVM"], en: ["SwiftUI", "MVVM"] },
  ),
  entry(
    "hazte-viral",
    "Hazte Viral",
    {
      es: "Repositorio de la app que analiza vídeos con IA y convierte ideas en guiones listos para grabar.",
      en: "Repository of the app that analyzes videos with AI and turns ideas into scripts ready to record.",
    },
    { es: ["Swift", "IA"], en: ["Swift", "AI"] },
  ),
  entry(
    "teleprompter",
    "Teleprompter",
    {
      es: "Lee guiones con fluidez mientras grabas vídeo: velocidad, tamaño de texto y modo espejo ajustables.",
      en: "Read scripts smoothly while you record video: adjustable speed, text size and mirror mode.",
    },
    { es: ["Swift"], en: ["Swift"] },
  ),
];
