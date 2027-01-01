import * as THREE from "three";

import type { AppEntry } from "@/content/apps";

/** Una textura por app: su captura real, con la misma proporción que la pantalla del iPhone 3D. */
export async function makeScreens(apps: AppEntry[]): Promise<THREE.Texture[]> {
  const loader = new THREE.TextureLoader();
  return Promise.all(
    apps.map(async (app) => {
      const texture = await loader.loadAsync(app.screen);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      return texture;
    }),
  );
}
