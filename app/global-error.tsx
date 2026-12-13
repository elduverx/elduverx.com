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
          background: "#f5f2e9",
          color: "#1d1b18",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: 32, margin: "0 0 12px" }}>Algo ha salido mal</h1>
          <p style={{ margin: "0 0 24px", color: "#625e55" }}>Inténtalo de nuevo en unos segundos.</p>
          <button
            onClick={reset}
            style={{
              padding: "12px 20px",
              border: "1px solid #1d1b18",
              borderRadius: 3,
              background: "#e34f32",
              color: "#fff",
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
