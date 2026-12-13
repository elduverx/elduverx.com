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
