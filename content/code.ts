import { github } from "./github";

export interface CodeRepo {
  name: string;
  title: string;
  description: string;
  tags: string[];
  url: string;
  /** Año de creación y del último cambio, tomados de GitHub. */
  created: string;
  pushed: string;
}

const entry = (
  name: string,
  title: string,
  description: string,
  tags: string[],
): CodeRepo => ({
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
    "ihostal",
    "iHostal",
    "App inmobiliaria completa hecha en Swift. El código está abierto para estudiarlo y ejecutarlo desde Xcode.",
    ["Swift", "Xcode"],
  ),
  entry(
    "comfortaapp",
    "Comforta",
    "App iOS nativa para reservar viajes de larga distancia: tarifas en tiempo real, Sign in with Apple, seguimiento del conductor, pagos y valoraciones.",
    ["Swift", "Sign in with Apple", "Pagos"],
  ),
  entry(
    "ArtAcademy",
    "Art Academy",
    "Plataforma educativa para el sector belleza que conecta profesoras certificadas con alumnas de manicura y nail art.",
    ["SwiftUI", "MVVM"],
  ),
  entry(
    "hazte-viral",
    "Hazte Viral",
    "Repositorio de la app que analiza vídeos con IA y convierte ideas en guiones listos para grabar.",
    ["Swift", "IA"],
  ),
  entry(
    "teleprompter",
    "Teleprompter",
    "Lee guiones con fluidez mientras grabas vídeo: velocidad, tamaño de texto y modo espejo ajustables.",
    ["Swift"],
  ),
];
