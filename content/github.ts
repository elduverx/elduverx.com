import snapshot from "./github.json";

export interface YearRow {
  year: number;
  web: number;
  swift: number;
  other: number;
}

/** Datos públicos de GitHub guardados con `npm run github:sync`. */
export const github = {
  generatedAt: snapshot.generatedAt,
  since: snapshot.profile.since,
  ownRepos: snapshot.profile.ownRepos,
  hireable: snapshot.profile.hireable,
  years: snapshot.years as YearRow[],
  firstSwift: snapshot.firstSwift as { name: string; date: string },
  featured: snapshot.featured as Record<
    string,
    { url: string; language: string; created: string; pushed: string }
  >,
};

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "2022-12-12" → "dic 2022" */
export function formatMonthYear(iso: string): string {
  const [year, month] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

/** "2022-12-12" → "12 dic 2022" */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
