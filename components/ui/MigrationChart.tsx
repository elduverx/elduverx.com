import { github } from "@/content/github";
import { formatDate, type L, type Lang } from "@/lib/i18n";

const copy: L<{
  aria: (rows: string) => string;
  row: (year: number, web: number, swift: number) => string;
  first: string;
  total: (n: number, since: string) => string;
}> = {
  es: {
    aria: (rows) => `Repositorios públicos por año: ${rows}.`,
    row: (year, web, swift) => `${year}, ${web} web y ${swift} Swift`,
    first: "mi primer repositorio en Swift",
    total: (n, since) => `${n} repos públicos creados desde ${since}`,
  },
  en: {
    aria: (rows) => `Public repositories per year: ${rows}.`,
    row: (year, web, swift) => `${year}, ${web} web and ${swift} Swift`,
    first: "my first Swift repository",
    total: (n, since) => `${n} public repos created since ${since}`,
  },
};

/**
 * Un cuadrado por repositorio público propio, agrupados por año de creación.
 * Los datos salen de content/github.json (npm run github:sync).
 */
export function MigrationChart({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const total = github.years.reduce((sum, row) => sum + row.web + row.swift + row.other, 0);
  const rows = Math.max(...github.years.map((row) => row.web + row.swift + row.other));

  return (
    <figure
      className="chart"
      data-chart
      style={{ "--rows": rows } as React.CSSProperties}
      aria-label={t.aria(github.years.map((row) => t.row(row.year, row.web, row.swift)).join("; "))}
    >
      <div className="chart-cols" aria-hidden="true">
        {github.years.map((row) => (
          <div className="chart-col" key={row.year}>
            <div className="chart-stack">
              {Array.from({ length: row.other }, (_, i) => (
                <i className="sq sq-other" key={`o${i}`} />
              ))}
              {Array.from({ length: row.web }, (_, i) => (
                <i className="sq sq-web" key={`w${i}`} />
              ))}
              {Array.from({ length: row.swift }, (_, i) => (
                <i className="sq sq-swift" key={`s${i}`} />
              ))}
            </div>
            <span className="chart-year">{row.year}</span>
          </div>
        ))}
      </div>

      <figcaption className="chart-caption">
        <span className="legend">
          <span className="legend-item">
            <i className="sq sq-web" /> Web
          </span>
          <span className="legend-item">
            <i className="sq sq-swift" /> Swift
          </span>
        </span>
        <span className="chart-note" data-chart-note>
          <b>{formatDate(github.firstSwift.date, lang)}</b> · {t.first}
        </span>
        <span className="chart-source">
          {t.total(total, github.since)} ·{" "}
          <a href="https://github.com/elduverx" target="_blank" rel="noreferrer">
            github.com/elduverx
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
