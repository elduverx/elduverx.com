#!/usr/bin/env node
/**
 * Guarda una instantánea de datos públicos de GitHub en content/github.json.
 * La web usa ese archivo: no consulta la API en cada visita ni en cada build.
 *
 *   npm run github:sync
 *
 * Solo lee repos públicos propios (no forks). Vuelve a ejecutarlo cuando quieras
 * refrescar las cifras; la API sin token permite 60 peticiones por hora.
 */
import { writeFile } from "node:fs/promises";

const USER = "elduverx";
const OUT = new URL("../content/github.json", import.meta.url);

// Lenguajes que cuentan como "web" en el gráfico de migración.
const WEB = new Set(["JavaScript", "TypeScript", "HTML", "CSS", "SCSS", "Liquid"]);

// Repos que la web enseña con detalle (ver content/code.ts).
const FEATURED = ["XCStringAI", "ihostal", "comfortaapp", "ArtAcademy", "hazte-viral", "teleprompter"];

async function api(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-snapshot" },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} en ${path}`);
  return res.json();
}

const profile = await api(`/users/${USER}`);

const repos = [];
for (let page = 1; ; page++) {
  const batch = await api(`/users/${USER}/repos?per_page=100&page=${page}`);
  repos.push(...batch);
  if (batch.length < 100) break;
}

const own = repos.filter((r) => !r.fork);
const byYear = new Map();
let firstSwift = null;

for (const repo of own.sort((a, b) => a.created_at.localeCompare(b.created_at))) {
  if (!repo.language) continue; // repos vacíos
  const year = Number(repo.created_at.slice(0, 4));
  const row = byYear.get(year) ?? { year, web: 0, swift: 0, other: 0 };
  if (repo.language === "Swift") {
    row.swift++;
    firstSwift ??= { name: repo.name, date: repo.created_at.slice(0, 10) };
  } else if (WEB.has(repo.language)) row.web++;
  else row.other++;
  byYear.set(year, row);
}

const featured = Object.fromEntries(
  FEATURED.map((name) => {
    const r = own.find((x) => x.name === name);
    if (!r) throw new Error(`No encuentro el repo ${name}`);
    return [
      name,
      {
        url: r.html_url,
        language: r.language,
        created: r.created_at.slice(0, 10),
        pushed: r.pushed_at.slice(0, 10),
      },
    ];
  }),
);

const snapshot = {
  generatedAt: new Date().toISOString().slice(0, 10),
  profile: {
    login: profile.login,
    bio: profile.bio,
    location: profile.location,
    since: profile.created_at.slice(0, 4),
    publicRepos: profile.public_repos,
    ownRepos: own.length,
    hireable: Boolean(profile.hireable),
  },
  years: [...byYear.values()].sort((a, b) => a.year - b.year),
  firstSwift,
  featured,
};

await writeFile(OUT, JSON.stringify(snapshot, null, 2) + "\n");
console.log(`✔ content/github.json (${own.length} repos propios, desde ${snapshot.profile.since})`);
console.table(snapshot.years);
console.log("Primer repo en Swift:", firstSwift);
