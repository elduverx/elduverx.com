/** Pantalla de carga: solo se muestra si hay JavaScript (clase `js` en <html>). */
export function Loader() {
  return (
    <div className="loader" data-loader aria-hidden="true">
      <span className="loader-mark">DM</span>
      <span className="loader-count">
        <b data-loader-count>0</b>%
      </span>
    </div>
  );
}
