import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata = {
  title: "404",
};

/** El 404 no sabe en qué idioma estaba la visita, así que va en los dos. */
export default function NotFound() {
  return (
    <>
      <SiteHeader lang="es" />
      <main className="not-found">
        <p className="eyebrow">Error 404</p>
        <h1>
          Esta página
          <br />
          <span>no existe.</span>
        </h1>
        <p>
          Puede que el enlace haya cambiado o que nunca haya existido.
          <br />
          <span lang="en">The link may have changed, or it may never have existed.</span>
        </p>
        <Link className="btn btn-lime" href="/">
          <ArrowLeft size={17} aria-hidden="true" /> Volver al inicio · Back home
        </Link>
      </main>
      <SiteFooter lang="es" />
    </>
  );
}
