/** Idiomas del sitio: español en `/` e inglés en `/en`. */
export const langs = ["es", "en"] as const;
export type Lang = (typeof langs)[number];

/** Un texto con su versión en cada idioma. TypeScript obliga a rellenar las dos. */
export type L<T = string> = Record<Lang, T>;

export const defaultLang: Lang = "es";

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}

/** Ruta de la portada en cada idioma. */
export function homePath(lang: Lang): string {
  return lang === "es" ? "/" : "/en";
}

/** Enlace a una sección de la portada: `/#apps` en español, `/en#apps` en inglés. */
export function sectionHref(lang: Lang, id: string): string {
  return `${homePath(lang)}#${id}`;
}

export const htmlLang: L = { es: "es", en: "en" };
export const ogLocale: L = { es: "es_ES", en: "en_US" };

const MONTHS: L<string[]> = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

/** "2022-12-12" → "12 dic 2022" / "12 Dec 2022" */
export function formatDate(iso: string, lang: Lang): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[lang][month - 1]} ${year}`;
}

/** "2022-12-12" → "dic 2022" / "Dec 2022" */
export function formatMonthYear(iso: string, lang: Lang): string {
  const [year, month] = iso.split("-").map(Number);
  return `${MONTHS[lang][month - 1]} ${year}`;
}
