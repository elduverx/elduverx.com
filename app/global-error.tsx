"use client";

/**
 * Último recurso si falla el layout raíz. Sustituye al layout, así que no
 * recibe la hoja de estilos global: los estilos van en línea.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0a0a09",
          color: "#f2efe6",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: 32, margin: "0 0 12px" }}>Algo ha salido mal</h1>
          <p style={{ margin: "0 0 24px", color: "#8f8b7f" }}>Inténtalo de nuevo en unos segundos.</p>
          <button
            onClick={reset}
            style={{
              padding: "12px 20px",
              border: "1px solid #d7ed70",
              borderRadius: 999,
              background: "#d7ed70",
              color: "#0a0a09",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reintentar
          </button>
        </div>
      </body>
    </html>
  );
}
