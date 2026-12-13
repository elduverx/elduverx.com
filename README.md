# Portfolio · Duverney Muriel

Web personal con mis apps de iOS y los proyectos en los que trabajo. Hecha con
Next.js (App Router), TypeScript y CSS plano: sin librerías de UI ni de estilos.

**Producción:** [elduverx.com](https://elduverx.com)

## Empezar

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando             | Qué hace                                  |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                    |
| `npm run build`     | Compilación de producción                 |
| `npm run start`     | Sirve la compilación de producción        |
| `npm run lint`      | ESLint (`next/core-web-vitals`)           |
| `npm run typecheck` | Comprobación de tipos con `tsc`           |

Variable opcional: `NEXT_PUBLIC_SITE_URL` cambia el dominio usado en el sitemap
y en los metadatos (por defecto `https://elduverx.com`).

## Estructura

```
app/               Rutas. layout.tsx monta cabecera y pie; page.tsx compone la portada.
  privacy/         Política de privacidad de Organizate (URL usada en App Store).
  privacy-policy/  Política de privacidad general del sitio.
  teleprompter/    Página de soporte y App Review de Teleprompter.
  icon.tsx, apple-icon.tsx, opengraph-image.tsx   Imágenes generadas con next/og.
components/
  layout/          Cabecera, pie y marca.
  sections/        Una sección de la portada por archivo.
  ui/              Tarjetas y piezas reutilizables.
  legal/           Estructura común de las páginas legales.
content/           Datos editables: apps, proyectos, habilidades y datos del sitio.
styles/            CSS dividido por componente (index.css fija el orden).
public/apps/       Iconos y capturas de las apps.
```

## Cómo actualizar el contenido

- **Añadir o cambiar una app publicada:** edita `content/apps.ts` y deja su icono
  en `public/apps/`.
- **Proyectos destacados:** `content/projects.ts`.
- **Habilidades y cifras de resumen:** `content/skills.ts`.
- **Correo, redes y URL del sitio:** `content/site.ts`.

## Rutas que no deben desaparecer

`/privacy`, `/privacy-policy` y `/teleprompter` están enlazadas como URL de
privacidad o soporte desde fichas de la App Store. Si las mueves, actualiza antes
esas fichas en App Store Connect.

## Despliegue

Pensado para [Vercel](https://vercel.com): importa el repositorio y el framework
se detecta solo. Las rutas antiguas de la plantilla original (`/work`,
`/aboutme`, `/packs/*`…) se redirigen en `next.config.mjs`.
