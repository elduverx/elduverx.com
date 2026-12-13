import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

interface LegalPageProps {
  title: string;
  /** Línea bajo el título: app, fecha de actualización, etc. */
  meta?: ReactNode;
  children: ReactNode;
}

/** Estructura común de las páginas legales y de soporte. */
export function LegalPage({ title, meta, children }: LegalPageProps) {
  return (
    <>
      <SiteHeader lang="es" />
      <main className="legal">
        <Link className="text-link legal-back" href="/">
          <ArrowLeft size={15} aria-hidden="true" /> Volver al inicio
        </Link>

        <h1>{title}</h1>
        {meta && <p className="legal-meta">{meta}</p>}

        <div className="legal-body">{children}</div>
      </main>
      <SiteFooter lang="es" />
    </>
  );
}
