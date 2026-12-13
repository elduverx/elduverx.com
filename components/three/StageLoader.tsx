"use client";

import dynamic from "next/dynamic";

// Three.js pesa bastante: se descarga después de pintar el texto, sin bloquear la carga.
const Stage = dynamic(() => import("./Stage"), { ssr: false });

export function StageLoader() {
  return (
    <div className="stage" aria-hidden="true">
      <Stage />
    </div>
  );
}
