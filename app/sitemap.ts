import type { MetadataRoute } from "next";

import { site } from "@/content/site";

const alternates = { languages: { es: `${site.url}/`, en: `${site.url}/en` } };

/** Portada en cada idioma (con sus alternativas) y las páginas legales, que solo existen en español. */
const routes: Array<{ path: string; priority: number; alternates?: typeof alternates }> = [
  { path: "/", priority: 1, alternates },
  { path: "/en", priority: 0.9, alternates },
  { path: "/teleprompter", priority: 0.6 },
  { path: "/privacy", priority: 0.5 },
  { path: "/privacy-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, priority, alternates }) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
    alternates,
  }));
}
