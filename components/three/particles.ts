import * as THREE from "three";

import type { Rng } from "./shapes";

const vertexShader = /* glsl */ `
  uniform float uStage;
  uniform float uTime;
  uniform float uAlpha;
  uniform float uSize;
  uniform float uScale;
  uniform vec3 uMouse;

  attribute vec3 aT0;
  attribute vec3 aT1;
  attribute vec3 aT2;
  attribute vec3 aT3;
  attribute vec4 aRnd;

  varying float vAlpha;
  varying vec3 vColor;

  vec3 pick(float i) {
    if (i < 0.5) return aT0;
    if (i < 1.5) return aT1;
    if (i < 2.5) return aT2;
    return aT3;
  }

  void main() {
    float s = clamp(uStage, 0.0, 2.9999);
    float i = floor(s);
    float t = s - i;

    // Cada partícula sale con un retraso propio: el cambio de forma es orgánico.
    float tt = smoothstep(aRnd.x * 0.4, 0.6 + aRnd.x * 0.4, t);
    vec3 p = mix(pick(i), pick(i + 1.0), tt);

    // Turbulencia durante el viaje + respiración suave en reposo.
    float travel = sin(tt * 3.14159265);
    float ph = aRnd.w * 6.2831853;
    vec3 wobble = vec3(
      sin(uTime * 0.6 + ph * 3.0),
      cos(uTime * 0.5 + ph * 2.0),
      sin(uTime * 0.4 + ph * 5.0)
    );
    p += wobble * (travel * 0.75 + 0.012);

    vec4 wp = modelMatrix * vec4(p, 1.0);

    // El cursor aparta las partículas cercanas.
    vec2 d = wp.xy - uMouse.xy;
    float f = smoothstep(1.4, 0.0, length(d));
    wp.xy += normalize(d + vec2(1e-4)) * f * f * 0.6;
    wp.z += f * 0.5;

    vec4 mv = viewMatrix * wp;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aRnd.y * uScale / -mv.z;

    vec3 cream = vec3(0.95, 0.93, 0.88);
    vec3 lime = vec3(0.84, 0.93, 0.44);
    vec3 orange = vec3(1.0, 0.35, 0.21);
    vec3 col = mix(cream, lime, smoothstep(0.3, 0.85, aRnd.z));
    col = mix(col, orange, step(0.955, aRnd.z));
    vColor = col;
    vAlpha = uAlpha * (0.35 + 0.65 * (aRnd.y - 0.6) / 1.0) * (1.0 - f * 0.35);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = 1.0 - smoothstep(0.0, 1.0, d);
    a *= a;
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

export function createParticles(count: number, targets: Float32Array[], rng: Rng) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(targets[0], 3));
  targets.forEach((array, i) => geometry.setAttribute(`aT${i}`, new THREE.BufferAttribute(array, 3)));

  const random = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    random[i * 4] = rng();
    random[i * 4 + 1] = 0.6 + rng();
    random[i * 4 + 2] = rng();
    random[i * 4 + 3] = rng();
  }
  geometry.setAttribute("aRnd", new THREE.BufferAttribute(random, 4));

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uStage: { value: 0 },
      uTime: { value: 0 },
      uAlpha: { value: 1 },
      uSize: { value: 0.024 },
      uScale: { value: 1000 },
      uMouse: { value: new THREE.Vector3(999, 999, 0) },
    },
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return { points, material, geometry };
}
