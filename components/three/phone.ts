import * as THREE from "three";

import { PHONE } from "./shapes";

function roundedShape(w: number, h: number, r: number): THREE.Shape {
  const x = -w / 2;
  const y = -h / 2;
  const s = new THREE.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Geometría plana con UV de 0 a 1, para poder estirar una textura sobre ella. */
function roundedPlane(w: number, h: number, r: number): THREE.ShapeGeometry {
  const geometry = new THREE.ShapeGeometry(roundedShape(w, h, r), 32);
  const uv = geometry.attributes.uv;
  const pos = geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  }
  return geometry;
}

const screenVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const screenFragment = /* glsl */ `
  uniform sampler2D uA;
  uniform sampler2D uB;
  uniform float uMix;
  uniform float uOpacity;
  uniform float uSheen;
  varying vec2 vUv;

  void main() {
    vec4 c = mix(texture2D(uA, vUv), texture2D(uB, vUv), uMix);
    // Reflejo diagonal del cristal
    float sheen = smoothstep(0.0, 0.5, 1.0 - abs((vUv.x * 0.8 + vUv.y * 0.6) - uSheen) * 2.6) * 0.075;
    gl_FragColor = vec4(c.rgb + sheen, uOpacity);
    #include <colorspace_fragment>
  }
`;

export interface PhoneUpdate {
  app: number;
  opacity: number;
  spin: number;
  time: number;
  px: number;
  py: number;
}

export function createPhone(screens: THREE.Texture[]) {
  const { w, h, r, depth, bevel } = PHONE;
  const group = new THREE.Group();
  const fading: Array<THREE.Material & { opacity: number }> = [];
  const disposables: Array<{ dispose(): void }> = [];

  const track = <T extends THREE.Material & { opacity: number }>(material: T): T => {
    material.transparent = true;
    fading.push(material);
    disposables.push(material);
    return material;
  };

  // Carrocería de titanio
  const bodyGeometry = new THREE.ExtrudeGeometry(roundedShape(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 8,
    curveSegments: 40,
  });
  bodyGeometry.center();
  const front = depth / 2 + bevel;
  const metal = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x55555a,
      metalness: 1,
      roughness: 0.28,
      clearcoat: 0.35,
      clearcoatRoughness: 0.35,
    }),
  );
  group.add(new THREE.Mesh(bodyGeometry, metal));
  disposables.push(bodyGeometry);

  // Marco negro de cristal
  const bezelGeometry = roundedPlane(w - 0.05, h - 0.05, r - 0.025);
  const bezel = track(new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 0.18, metalness: 0.2 }));
  const bezelMesh = new THREE.Mesh(bezelGeometry, bezel);
  bezelMesh.position.z = front + 0.0008;
  group.add(bezelMesh);
  disposables.push(bezelGeometry);

  // Pantalla
  const screenGeometry = roundedPlane(w - 0.1, h - 0.1, r - 0.05);
  const screenMaterial = new THREE.ShaderMaterial({
    vertexShader: screenVertex,
    fragmentShader: screenFragment,
    transparent: true,
    toneMapped: false,
    uniforms: {
      uA: { value: screens[0] },
      uB: { value: screens[Math.min(1, screens.length - 1)] },
      uMix: { value: 0 },
      uOpacity: { value: 1 },
      uSheen: { value: 0.5 },
    },
  });
  disposables.push(screenGeometry, screenMaterial);
  const screenMesh = new THREE.Mesh(screenGeometry, screenMaterial);
  screenMesh.position.z = front + 0.0016;
  group.add(screenMesh);

  // Dynamic Island
  const islandGeometry = roundedPlane(0.4, 0.11, 0.055);
  const island = track(new THREE.MeshBasicMaterial({ color: 0x000000 }));
  const islandMesh = new THREE.Mesh(islandGeometry, island);
  islandMesh.position.set(0, h / 2 - 0.19, front + 0.0024);
  group.add(islandMesh);
  disposables.push(islandGeometry);

  // Botones laterales
  const buttonGeometry = new THREE.BoxGeometry(0.02, 1, 0.045);
  disposables.push(buttonGeometry);
  const addButton = (x: number, y: number, length: number) => {
    const mesh = new THREE.Mesh(buttonGeometry, metal);
    mesh.scale.y = length;
    mesh.position.set(x, y, 0);
    group.add(mesh);
  };
  addButton(-w / 2 - 0.004, 0.75, 0.1);
  addButton(-w / 2 - 0.004, 0.45, 0.22);
  addButton(-w / 2 - 0.004, 0.12, 0.22);
  addButton(w / 2 + 0.004, 0.5, 0.36);

  let lastA = -1;
  let lastB = -1;

  function update({ app, opacity, spin, time, px, py }: PhoneUpdate) {
    group.visible = opacity > 0.002;
    if (!group.visible) return;

    const last = screens.length - 1;
    const a = Math.min(Math.floor(app), last);
    const b = Math.min(a + 1, last);
    if (a !== lastA) {
      screenMaterial.uniforms.uA.value = screens[a];
      lastA = a;
    }
    if (b !== lastB) {
      screenMaterial.uniforms.uB.value = screens[b];
      lastB = b;
    }
    const f = app - a;
    screenMaterial.uniforms.uMix.value = f * f * (3 - 2 * f);

    group.rotation.y = spin + px * 0.35 + Math.sin(time * 0.5) * 0.07;
    group.rotation.x = -py * 0.15 + Math.sin(time * 0.4) * 0.02;
    group.position.y = Math.sin(time * 0.8) * 0.045;
    group.scale.setScalar(0.94 + 0.06 * opacity);

    screenMaterial.uniforms.uSheen.value = 0.5 + group.rotation.y * 0.9;
    screenMaterial.uniforms.uOpacity.value = opacity;
    for (const material of fading) material.opacity = opacity;
  }

  function dispose() {
    for (const item of disposables) item.dispose();
  }

  return { group, update, dispose };
}
