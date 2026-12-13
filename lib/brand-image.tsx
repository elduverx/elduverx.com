/**
 * Piezas visuales para las imágenes generadas con `next/og` (favicon, icono de
 * Apple e imagen Open Graph). Satori solo admite estilos inline.
 */
export const brandColors = {
  ink: "#0a0a09",
  cream: "#f2efe6",
  muted: "#8f8b7f",
  lime: "#d7ed70",
  orange: "#ff5a36",
};

/** Círculo lima con las iniciales sobre fondo oscuro, igual que la marca de la web. */
export function BrandMarkImage({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brandColors.ink,
      }}
    >
      <div
        style={{
          width: size * 0.88,
          height: size * 0.88,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: brandColors.lime,
          color: brandColors.ink,
          fontSize: size * 0.4,
          fontWeight: 700,
          letterSpacing: -size * 0.02,
        }}
      >
        DM
      </div>
    </div>
  );
}
