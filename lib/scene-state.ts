/**
 * Estado compartido entre el scroll (GSAP) y la escena 3D (Three.js).
 *
 * GSAP anima estos valores con ScrollTrigger; la escena los lee en cada
 * fotograma. Así los dos mundos no se conocen entre sí.
 */
export interface ScenePose {
  /** Desplazamiento horizontal como fracción del ancho visible (0 = centro). */
  x: number;
  /** Desplazamiento vertical como fracción del alto visible. */
  y: number;
  scale: number;
  /** Opacidad de las partículas. */
  alpha: number;
}

export interface SceneState extends ScenePose {
  /** Forma de las partículas: 0 nube · 1 ventana web · 2 móvil · 3 "DM". */
  stage: number;
  /** Aparición del iPhone sólido (0–1). */
  phone: number;
  /** Giro adicional del iPhone, en radianes. */
  phoneSpin: number;
  /** App mostrada en la pantalla del iPhone (flotante, 0–3). */
  app: number;
}

export const sceneState: SceneState = {
  x: 0.23,
  y: 0,
  scale: 1,
  alpha: 0,
  stage: 0,
  phone: 0,
  phoneSpin: 0,
  app: 0,
};
