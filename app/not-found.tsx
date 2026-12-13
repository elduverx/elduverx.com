import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">ERROR 404</p>
      <h1>
        Esta página
        <br />
        <span>no existe.</span>
      </h1>
      <p>Puede que el enlace haya cambiado o que nunca haya existido.</p>
      <Link className="button button-primary" href="/">
        <ArrowLeft size={17} aria-hidden="true" /> Volver al inicio
      </Link>
    </main>
  );
}
