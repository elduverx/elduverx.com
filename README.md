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

Variable opcional: `NEXT_PUBLIC_SITE_URL` cambia el dominio usado en el sitemap y en los
metadatos (por defecto `https://elduverx.com`).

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
app/               Rutas. page.tsx compone la portada; layout.tsx carga fuentes y metadatos.
  privacy/         Privacidad de Organizate (URL usada en la App Store).
  privacy-policy/  Privacidad general del sitio.
  teleprompter/    Soporte y App Review de Teleprompter.
  icon.tsx, apple-icon.tsx, opengraph-image.tsx   Imágenes generadas con next/og.
components/
  sections/        Un capítulo de la portada por archivo.
  three/           Escena: partículas, iPhone, pantallas de las apps.
  motion/          Animación de scroll.
  layout/, ui/, legal/
content/           Datos editables (ver abajo).
scripts/           github-snapshot.mjs
styles/            CSS por área; index.css fija el orden.
public/apps/       Iconos y capturas de las apps.
```

## Cómo actualizar el contenido

| Quiero cambiar…                    | Archivo               |
| ---------------------------------- | --------------------- |
| Una app de la App Store            | `content/apps.ts`     |
| Proyectos destacados               | `content/projects.ts` |
| Webs de la etapa «Antes»           | `content/web.ts`      |
| Repos de «Código abierto»          | `content/code.ts`     |
| Herramientas de las marquesinas    | `content/skills.ts`   |
| Correo, redes, ubicación, metadatos | `content/site.ts`    |

Una app nueva necesita su icono en `public/apps/` y los dos colores de `screen`: con ellos
se dibuja su pantalla de inicio en el iPhone 3D.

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
