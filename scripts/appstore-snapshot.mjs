#!/usr/bin/env node
/**
 * Guarda una instantánea de tus apps publicadas en la App Store (API pública de
 * Apple, sin claves) en content/appstore.json. La web usa ese archivo.
 *
 *   npm run store:sync
 *
 * Avisa de las apps nuevas del perfil que todavía no tienen texto e icono en
 * content/store.ts (y no se mostrarán hasta que los añadas).
 */
import { readFile, writeFile } from "node:fs/promises";

const DEVELOPER_ID = "1861505676";
const COUNTRY = "es";
const OUT = new URL("../content/appstore.json", import.meta.url);

const res = await fetch(
  `https://itunes.apple.com/lookup?id=${DEVELOPER_ID}&entity=software&country=${COUNTRY}&limit=200`,
  { headers: { "User-Agent": "portfolio-snapshot" } },
);
if (!res.ok) throw new Error(`Apple respondió ${res.status}`);
const { results } = await res.json();

const developer = results.find((r) => r.wrapperType === "artist");
const apps = results
  .filter((r) => r.kind === "software")
  .map((r) => ({
    id: String(r.trackId),
    name: r.trackName,
    category: r.primaryGenreName,
    price: r.formattedPrice,
    url: r.trackViewUrl.split("?")[0],
    released: r.releaseDate.slice(0, 10),
    version: r.version,
  }))
  .sort((a, b) => b.released.localeCompare(a.released));

const snapshot = {
  generatedAt: new Date().toISOString().slice(0, 10),
  developer: {
    name: developer?.artistName ?? "Duverney Muriel",
    id: DEVELOPER_ID,
    url: `https://apps.apple.com/${COUNTRY}/developer/duverney-muriel/id${DEVELOPER_ID}`,
  },
  apps,
};

await writeFile(OUT, JSON.stringify(snapshot, null, 2) + "\n");
console.log(`✔ content/appstore.json · ${apps.length} apps de ${snapshot.developer.name}`);
console.table(apps.map(({ id, name, price, released }) => ({ id, name, price, released })));

// ¿Hay apps sin ficha curada?
const store = await readFile(new URL("../content/store.ts", import.meta.url), "utf8");
const missing = apps.filter((app) => !store.includes(`"${app.id}"`));
if (missing.length) {
  console.warn("\n⚠ Faltan en content/store.ts (no se mostrarán):");
  for (const app of missing) console.warn(`  ${app.id}  ${app.name}`);
}
