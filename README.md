# Portfolio · Duverney Muriel

**Empecé en la web. Hoy hago apps.** Web personal que cuenta ese salto: una escena 3D
que empieza siendo una ventana de navegador hecha de partículas y, al hacer scroll, se
convierte en un iPhone que enseña mis apps.

**Producción:** [elduverx.com](https://elduverx.com)

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · **Three.js** (escena y partículas) ·
**GSAP** (ScrollTrigger y SplitText) · Lenis (scroll suave) · CSS plano.

## Empezar

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando               | Qué hace                                                    |
| --------------------- | ----------------------------------------------------------- |
| `npm run dev`         | Servidor de desarrollo                                      |
| `npm run build`       | Compilación de producción                                   |
| `npm run start`       | Sirve la compilación de producción                          |
| `npm run lint`        | ESLint                                                      |
| `npm run typecheck`   | Comprobación de tipos                                       |
| `npm run github:sync` | Actualiza `content/github.json` con los datos de GitHub     |
| `npm run store:sync`  | Actualiza `content/appstore.json` con tu perfil de Apple    |

Variable opcional: `NEXT_PUBLIC_SITE_URL` cambia el dominio usado en el sitemap y en los
metadatos (por defecto `https://elduverx.com`).

## Idiomas

La web existe en español (`/`) y en inglés (`/en`), con un selector ES | EN junto al botón
«Hablemos». Cada idioma es una ruta real con su `<html lang>`, su metadato Open Graph y sus
`hreflang`, así que se indexa por separado.

- Los textos de cada sección viven en un objeto `copy` al principio de su componente, con
  `es` y `en` juntos; TypeScript falla si falta uno.
- Los datos (apps, webs, proyectos, repos) llevan sus campos de texto como `{ es, en }`.
- `lib/i18n.ts` tiene los helpers (`Lang`, `L<T>`, fechas por idioma).
- Las páginas legales y de soporte (`/privacy`, `/privacy-policy`, `/teleprompter`) solo
  existen en español, porque las usan las fichas de la App Store.

Internamente todo cuelga de `app/[lang]/`; `next.config.mjs` reescribe `/` a `/es` para que el
español no lleve prefijo.

## Cómo funciona

El HTML se renderiza completo en el servidor (indexable y legible sin JavaScript). Dos
capas lo mejoran en el navegador:

- **`components/three/`** · una escena fija de fondo. Las partículas pasan por cuatro
  formas (nube → ventana web → iPhone → «DM») y el iPhone sólido muestra la pantalla de
  cada app. Se carga de forma diferida para no frenar la primera pintura.
- **`components/motion/Motion.tsx`** · GSAP + ScrollTrigger. Fija «El salto» y las apps,
  anima los titulares y conecta el scroll con la escena a través de `lib/scene-state.ts`:
  GSAP escribe ahí, Three.js lee en cada fotograma.

Respeta `prefers-reduced-motion` (sin animación, todo el contenido visible) y, si no hay
WebGL, la web sigue funcionando sin la escena.

## Estructura

```
app/[lang]/        Rutas por idioma. page.tsx compone la portada; layout.tsx carga fuentes y metadatos.
  privacy/         Privacidad de Organizate (URL usada en la App Store).
  privacy-policy/  Privacidad general del sitio.
  teleprompter/    Soporte y App Review de Teleprompter.
  opengraph-image.tsx   Imagen Open Graph de cada idioma (next/og).
app/icon.tsx, apple-icon.tsx   Iconos generados con next/og.
components/
  sections/        Un capítulo de la portada por archivo.
  three/           Escena: partículas, iPhone, pantallas de las apps.
  motion/          Animación de scroll.
  layout/, ui/, legal/
content/           Datos editables (ver abajo).
scripts/           github-snapshot.mjs
styles/            CSS por área; index.css fija el orden.
public/apps/       Capturas de las apps destacadas (screens/) e imágenes de los proyectos.
public/store/      Iconos de todo el catálogo de la App Store.
public/cv/         Currículum en PDF (ES y EN).
```

## Cómo actualizar el contenido

| Quiero cambiar…                    | Archivo               |
| ---------------------------------- | --------------------- |
| Las apps del pase con el iPhone 3D | `content/apps.ts`     |
| El catálogo de la App Store        | `content/store.ts`    |
| El CV (fecha y archivos)           | `content/cv.ts`       |
| Proyectos destacados               | `content/projects.ts` |
| Webs de la etapa «Antes»           | `content/web.ts`      |
| Repos de «Código abierto»          | `content/code.ts`     |
| Herramientas de las marquesinas    | `content/skills.ts`   |
| Correo, redes, ubicación, metadatos | `content/site.ts`    |

Una app nueva necesita una captura real en `public/apps/screens/` (webp de 600 px de ancho, con la
proporción del iPhone) y el color `glow` de la luz de fondo.

### Catálogo de la App Store

Precio, fecha y enlace de cada app vienen de la API pública de Apple y se guardan en
`content/appstore.json`. Los textos y los iconos están en `content/store.ts` e
`public/store/`. Cuando publiques una app nueva:

```bash
npm run store:sync     # avisa de las apps que aún no tienen ficha en store.ts
```

Añade su entrada en `content/store.ts` (con su id de la App Store) y su icono en
`public/store/`.

### CV

Los PDF están en `public/cv/` (`Duverney-Muriel-CV-ES.pdf` y `-EN.pdf`). Para actualizarlos,
sustituye los archivos con el mismo nombre y cambia `cvUpdated` en `content/cv.ts`.
El peso que se muestra se calcula solo al compilar.

### Gráfico «repos por año»

Sale de datos públicos de GitHub guardados en `content/github.json`. Para refrescarlos:

```bash
npm run github:sync
```

## Rutas que no deben desaparecer

`/privacy`, `/privacy-policy` y `/teleprompter` están enlazadas como URL de privacidad o
soporte desde fichas de la App Store. Si las mueves, actualiza antes esas fichas en App
Store Connect.

## Despliegue

Pensado para [Vercel](https://vercel.com): importa el repositorio y el framework se detecta
solo. Las rutas antiguas de la plantilla original (`/work`, `/aboutme`, `/packs/*`…) se
redirigen en `next.config.mjs`.
