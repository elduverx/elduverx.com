/**
 * Piezas visuales para las imágenes generadas con `next/og` (favicon, icono de
 * Apple e imagen Open Graph). Satori solo admite estilos inline.
 */
export const brandColors = {
  ink: "#1d1b18",
  paper: "#f5f2e9",
  lime: "#d7ed70",
  accent: "#e34f32",
};

/** Círculo lima con las iniciales, igual que `.brand-mark` de la web. */
export function BrandMarkImage({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brandColors.paper,
      }}
    >
      <div
        style={{
          width: size * 0.92,
          height: size * 0.92,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          border: `${Math.max(1, Math.round(size / 28))}px solid ${brandColors.ink}`,
          background: brandColors.lime,
          color: brandColors.ink,
          fontSize: size * 0.42,
          fontWeight: 700,
          letterSpacing: -size * 0.02,
        }}
      >
        DM
      </div>
    </div>
  );
}
