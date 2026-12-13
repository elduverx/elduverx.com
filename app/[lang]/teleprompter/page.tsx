import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Teleprompter iOS - Información y Cumplimiento",
  description:
    "Información oficial de la app Teleprompter para iOS: funciones, privacidad, permisos, soporte y datos para App Review.",
  alternates: {
    canonical: "/teleprompter",
  },
};

/** Estas páginas solo existen en español (las usan las fichas de la App Store). */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "es" }];
}

const permissions = [
  {
    name: "Micrófono",
    use: "Grabación de video con audio desde la app.",
    required: "Solo cuando usas la función de grabación.",
  },
  {
    name: "Cámara",
    use: "Grabación de contenido usando el teleprompter.",
    required: "Solo cuando eliges grabar dentro de la app.",
  },
  {
    name: "Fotos / Biblioteca",
    use: "Guardar o importar guiones y videos.",
    required: "Solo cuando el usuario decide exportar o importar.",
  },
  {
    name: "Notificaciones",
    use: "Recordatorios opcionales de práctica o grabación.",
    required: "Opcional, configurable por el usuario.",
  },
];

const appReviewChecklist = [
  "La app no requiere cuenta obligatoria para funciones básicas de teleprompter.",
  "No se vende ni comparte información personal con terceros para marketing.",
  "Los permisos se solicitan en contexto y con propósito claro.",
  "La app incluye política de privacidad pública y contacto de soporte activo.",
  "La experiencia principal funciona sin depender de contenido externo bloqueante.",
];

export default function TeleprompterPage() {
  return (
    <LegalPage
      title="Teleprompter para iOS"
      meta={
        <>
          Página oficial de producto, privacidad y soporte.
          <br />
          <strong>Última actualización:</strong> 5 de marzo de 2026
        </>
      }
    >
      <section className="legal-card">
        <h2>Resumen de la app</h2>
        <p>
          Teleprompter ayuda a creadores, equipos comerciales y profesionales a leer guiones con
          fluidez mientras graban video. Permite ajustar velocidad, tamaño de texto, modo espejo
          y control de reproducción para grabaciones más naturales.
        </p>
      </section>

      <section className="legal-card">
        <h2>Permisos y uso</h2>
        <div className="legal-grid">
          {permissions.map((permission) => (
            <article className="legal-item" key={permission.name}>
              <h3>{permission.name}</h3>
              <p>
                <strong>Uso:</strong> {permission.use}
              </p>
              <p>
                <strong>Solicitud:</strong> {permission.required}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="legal-card">
        <h2>Privacidad y datos</h2>
        <ul>
          <li>Los guiones y configuraciones pueden almacenarse localmente en el dispositivo.</li>
          <li>No se vende información personal a terceros.</li>
          <li>No se usan datos sensibles para publicidad personalizada.</li>
          <li>
            Si en el futuro se añade analítica, será anónima y se actualizará esta página con
            transparencia.
          </li>
        </ul>
      </section>

      <section className="legal-card">
        <h2>Notas para App Review (iOS)</h2>
        <ul>
          {appReviewChecklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="legal-note">
          Si Apple solicita acceso de prueba, se proporcionarán credenciales temporales desde el
          panel de App Store Connect en el campo <strong>App Review Information</strong>.
        </p>
      </section>

      <section className="legal-card">
        <h2>Soporte y contacto</h2>
        <p>Para soporte técnico, dudas de privacidad o incidencias:</p>
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p className="legal-note">Tiempo de respuesta estimado: 24-72 horas hábiles.</p>
      </section>
    </LegalPage>
  );
}
