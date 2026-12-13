import { formatDate, github } from "@/content/github";

/**
 * Un cuadrado por repositorio público propio, agrupados por año de creación.
 * Los datos salen de content/github.json (npm run github:sync).
 */
export function MigrationChart() {
  const total = github.years.reduce((sum, row) => sum + row.web + row.swift + row.other, 0);
  const rows = Math.max(...github.years.map((row) => row.web + row.swift + row.other));

  return (
    <figure
      className="chart"
      data-chart
      style={{ "--rows": rows } as React.CSSProperties}
      aria-label={`Repositorios públicos por año: ${github.years
        .map((row) => `${row.year}, ${row.web} web y ${row.swift} Swift`)
        .join("; ")}.`}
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
          <b>{formatDate(github.firstSwift.date)}</b> · mi primer repositorio en Swift
        </span>
        <span className="chart-source">
          {total} repos públicos creados desde {github.since} ·{" "}
          <a href="https://github.com/elduverx" target="_blank" rel="noreferrer">
            github.com/elduverx
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
