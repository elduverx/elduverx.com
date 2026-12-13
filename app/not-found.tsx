import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found">
        <p className="eyebrow">Error 404</p>
        <h1>
          Esta página
          <br />
          <span>no existe.</span>
        </h1>
        <p>Puede que el enlace haya cambiado o que nunca haya existido.</p>
        <Link className="btn btn-lime" href="/">
          <ArrowLeft size={17} aria-hidden="true" /> Volver al inicio
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
