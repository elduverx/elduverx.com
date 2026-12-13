"use client";

import dynamic from "next/dynamic";

import type { Lang } from "@/lib/i18n";

// Three.js pesa bastante: se descarga después de pintar el texto, sin bloquear la carga.
const Stage = dynamic(() => import("./Stage"), { ssr: false });

export function StageLoader({ lang }: { lang: Lang }) {
  return (
    <div className="stage" aria-hidden="true">
      <Stage lang={lang} />
    </div>
  );
}
