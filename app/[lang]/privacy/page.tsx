import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacidad - Organizate",
  description:
    "Política de privacidad de Organizate, app iOS para organizar tu día por categorías, listas y tareas.",
  alternates: {
    canonical: "/privacy",
  },
};

/** Estas páginas solo existen en español (las usan las fichas de la App Store). */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "es" }];
}

const features = [
  "Crear categorías personalizadas (Casa, Trabajo, Gym, Compras, etc.).",
  "Crear listas dentro de cada categoría para organizarte mejor.",
  "Añadir tareas con notas y adjuntos (foto o video).",
  "Marcar tareas como completadas con una interfaz rápida y clara.",
  "Reordenar categorías y listas para adaptar la app a tu estilo.",
  "Recibir recordatorios locales para no olvidar lo importante.",
  "Diseñada para ser práctica, limpia y enfocada en lo esencial.",
  "Sin complicaciones. Sin ruido. Solo organización real para tu día a día.",
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Política de Privacidad"
      meta={
        <>
          <strong>App:</strong> Organizate
          <br />
          <strong>Última actualización:</strong> 12 de febrero de 2026
        </>
      }
    >
      <p>
        Organizate organiza tu vida de forma simple: por categorías y listas, como realmente
        piensas tu día.
      </p>

      <section>
        <h2>Con Organizate puedes:</h2>
        <ul>
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Datos y almacenamiento</h2>
        <p>
          Tu información se guarda localmente en tu dispositivo. No vendemos tu información
          personal ni la compartimos con terceros con fines comerciales.
        </p>
      </section>

      <section>
        <h2>Permisos del dispositivo</h2>
        <p>
          Organizate puede solicitar acceso a cámara, fotos y notificaciones únicamente para
          funciones de la app como adjuntar contenido y crear recordatorios locales.
        </p>
      </section>

      <section>
        <h2>Contacto</h2>
        <p>
          Si tienes preguntas sobre esta política, puedes escribir a{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
