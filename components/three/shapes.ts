/**
 * Formas de las partículas. Cada forma es una lista de N puntos (x, y, z)
 * muestreados sobre primitivas 2D: contornos, líneas, discos y relleno.
 */
export type Rng = () => number;
type Pt = [number, number, number];
type Prim = { weight: number; sample: (rng: Rng) => Pt };

export function mulberry32(seed: number): Rng {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Medidas compartidas con el iPhone sólido (phone.ts). */
export const PHONE = { w: 1.35, h: 2.8, r: 0.22, depth: 0.14, bevel: 0.018 };
export const PHONE_FRONT = PHONE.depth / 2 + PHONE.bevel;
export const WINDOW = { w: 4.7, h: 3.05 };
export const DM_WIDTH = 5.4;

const TAU = Math.PI * 2;
const jitter = (rng: Rng, amount: number) => (rng() - 0.5) * amount;

function rrectPath(w: number, h: number, r: number, seg = 10): Array<[number, number]> {
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw, hh);
  const pts: Array<[number, number]> = [];
  const corner = (cx: number, cy: number, a0: number) => {
    for (let i = 0; i <= seg; i++) {
      const a = a0 + (i / seg) * (Math.PI / 2);
      pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
    }
  };
  corner(hw - rad, hh - rad, 0);
  corner(-hw + rad, hh - rad, Math.PI / 2);
  corner(-hw + rad, -hh + rad, Math.PI);
  corner(hw - rad, -hh + rad, Math.PI * 1.5);
  pts.push(pts[0]);
  return pts;
}

function polylineSampler(path: Array<[number, number]>) {
  const cum = [0];
  for (let i = 1; i < path.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  }
  const total = cum[cum.length - 1];
  return (rng: Rng): [number, number] => {
    const d = rng() * total;
    let lo = 0;
    let hi = cum.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] < d) lo = mid;
      else hi = mid;
    }
    const t = (d - cum[lo]) / (cum[hi] - cum[lo] || 1);
    return [
      path[lo][0] + (path[hi][0] - path[lo][0]) * t,
      path[lo][1] + (path[hi][1] - path[lo][1]) * t,
    ];
  };
}

const outline = (w: number, h: number, r: number, cx: number, cy: number, z: number, weight: number): Prim => {
  const sampler = polylineSampler(rrectPath(w, h, r));
  return {
    weight,
    sample: (rng) => {
      const [x, y] = sampler(rng);
      return [cx + x, cy + y, z + jitter(rng, 0.012)];
    },
  };
};

const fillRRect = (w: number, h: number, r: number, cx: number, cy: number, z: number, weight: number): Prim => ({
  weight,
  sample: (rng) => {
    for (let i = 0; i < 24; i++) {
      const x = (rng() - 0.5) * w;
      const y = (rng() - 0.5) * h;
      const dx = Math.max(Math.abs(x) - (w / 2 - r), 0);
      const dy = Math.max(Math.abs(y) - (h / 2 - r), 0);
      if (dx * dx + dy * dy <= r * r) return [cx + x, cy + y, z + jitter(rng, 0.01)];
    }
    return [cx, cy, z];
  },
});

const polyline = (pts: Array<[number, number]>, z: number, weight: number): Prim => {
  const sampler = polylineSampler(pts);
  return {
    weight,
    sample: (rng) => {
      const [x, y] = sampler(rng);
      return [x, y, z + jitter(rng, 0.012)];
    },
  };
};

const line = (x1: number, y1: number, x2: number, y2: number, z: number, weight: number): Prim =>
  polyline(
    [
      [x1, y1],
      [x2, y2],
    ],
    z,
    weight,
  );

const disc = (radius: number, cx: number, cy: number, z: number, weight: number): Prim => ({
  weight,
  sample: (rng) => {
    const a = rng() * TAU;
    const d = Math.sqrt(rng()) * radius;
    return [cx + Math.cos(a) * d, cy + Math.sin(a) * d, z + jitter(rng, 0.01)];
  },
});

const ring = (radius: number, cx: number, cy: number, z: number, weight: number): Prim => ({
  weight,
  sample: (rng) => {
    const a = rng() * TAU;
    return [cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, z + jitter(rng, 0.01)];
  },
});

/** Reparte N puntos entre primitivas según su peso y los baraja. */
function assemble(prims: Prim[], n: number, rng: Rng): Float32Array {
  const total = prims.reduce((sum, p) => sum + p.weight, 0);
  const out = new Float32Array(n * 3);
  let idx = 0;
  prims.forEach((prim, i) => {
    const count = i === prims.length - 1 ? n - idx : Math.round((n * prim.weight) / total);
    for (let k = 0; k < count && idx < n; k++, idx++) {
      const [x, y, z] = prim.sample(rng);
      out[idx * 3] = x;
      out[idx * 3 + 1] = y;
      out[idx * 3 + 2] = z;
    }
  });
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    for (let c = 0; c < 3; c++) {
      const tmp = out[i * 3 + c];
      out[i * 3 + c] = out[j * 3 + c];
      out[j * 3 + c] = tmp;
    }
  }
  return out;
}

/** 0 · Nube dispersa de la que nace todo. */
export function buildCloud(n: number, rng: Rng): Float32Array {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = rng() * TAU;
    const v = Math.acos(2 * rng() - 1);
    const radius = 3.2 + Math.cbrt(rng()) * 6;
    out[i * 3] = Math.sin(v) * Math.cos(u) * radius * 1.3;
    out[i * 3 + 1] = Math.sin(v) * Math.sin(u) * radius * 0.8;
    out[i * 3 + 2] = Math.cos(v) * radius * 0.7 - 2;
  }
  return out;
}

/** 1 · Ventana de navegador: la etapa web. */
export function buildWindow(n: number, rng: Rng): Float32Array {
  const { w, h } = WINDOW;
  const top = h / 2;
  const left = -w / 2;
  const prims: Prim[] = [
    outline(w, h, 0.16, 0, 0, 0, 22),
    line(left, top - 0.44, -left, top - 0.44, 0, 4),
    disc(0.055, left + 0.3, top - 0.22, 0, 1),
    disc(0.055, left + 0.5, top - 0.22, 0, 1),
    disc(0.055, left + 0.7, top - 0.22, 0, 1),
    outline(2.3, 0.2, 0.1, 0.25, top - 0.22, 0, 5),
    // Cabecera de la página
    fillRRect(1.6, 0.1, 0.04, left + 1.2, 0.58, 0, 6),
    line(left + 0.4, 0.3, left + 2.2, 0.3, 0, 3),
    line(left + 0.4, 0.14, left + 2.0, 0.14, 0, 3),
    line(left + 0.4, -0.02, left + 1.4, -0.02, 0, 2),
    outline(0.75, 0.22, 0.11, left + 0.8, -0.34, 0, 3),
    // Imagen principal con sol y montañas
    outline(1.75, 1.3, 0.08, 1.15, 0.12, 0, 8),
    ring(0.2, 1.65, 0.46, 0, 2),
    polyline(
      [
        [0.4, -0.38],
        [0.95, 0.1],
        [1.3, -0.2],
        [1.6, 0.1],
        [1.95, -0.38],
      ],
      0,
      4,
    ),
    // Tarjetas inferiores
    outline(1.2, 0.5, 0.06, -1.45, -0.98, 0, 5),
    outline(1.2, 0.5, 0.06, 0, -0.98, 0, 5),
    outline(1.2, 0.5, 0.06, 1.45, -0.98, 0, 5),
    // Polvo sobre la superficie
    fillRRect(w - 0.1, h - 0.1, 0.14, 0, -0.1, 0, 22),
  ];
  return assemble(prims, n, rng);
}

/** 2 · iPhone: la etapa nativa. */
export function buildPhone(n: number, rng: Rng): Float32Array {
  const { w, h, r } = PHONE;
  const rim = PHONE_FRONT + 0.012; // el contorno sobresale: es el único trozo visible con el móvil sólido
  const inner = PHONE_FRONT - 0.03; // el contenido queda detrás de la pantalla sólida
  const prims: Prim[] = [
    outline(w, h, r, 0, 0, rim, 24),
    outline(w - 0.12, h - 0.12, r - 0.06, 0, 0, inner, 10),
    fillRRect(0.42, 0.12, 0.06, 0, h / 2 - 0.19, inner, 3),
    line(-w / 2 - 0.01, 0.55, -w / 2 - 0.01, 0.95, 0, 2),
    line(-w / 2 - 0.01, 0.1, -w / 2 - 0.01, 0.45, 0, 2),
    line(w / 2 + 0.01, 0.35, w / 2 + 0.01, 0.9, 0, 2),
    line(-0.55, h / 2 - 0.19, -0.35, h / 2 - 0.19, inner, 1),
    outline(0.16, 0.08, 0.02, 0.5, h / 2 - 0.19, inner, 1),
  ];
  // Cuadrícula de iconos 4 × 5 y dock
  const size = 0.22;
  const gap = 0.1;
  const x0 = -(4 * size + 3 * gap) / 2 + size / 2;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 4; col++) {
      prims.push(outline(size, size, 0.06, x0 + col * (size + gap), 0.78 - row * (size + gap + 0.09), inner, 1.3));
    }
  }
  for (let col = 0; col < 4; col++) {
    prims.push(outline(size, size, 0.06, x0 + col * (size + gap), -h / 2 + 0.34, inner, 1.3));
  }
  prims.push(outline(w - 0.22, 0.38, 0.14, 0, -h / 2 + 0.34, inner, 3));
  prims.push(fillRRect(w - 0.14, h - 0.14, r - 0.07, 0, 0, inner, 20));
  return assemble(prims, n, rng);
}

/** 3 · Texto (las iniciales): muestrea los píxeles de un canvas 2D. */
export function buildText(text: string, n: number, rng: Rng): Float32Array {
  const cw = 1200;
  const ch = 520;
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  const out = new Float32Array(n * 3);
  if (!ctx) return out;
  ctx.fillStyle = "#fff";
  ctx.font = '800 470px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, cw / 2, ch / 2 + 20);
  const { data } = ctx.getImageData(0, 0, cw, ch);
  const hits: number[] = [];
  for (let y = 0; y < ch; y += 2) {
    for (let x = 0; x < cw; x += 2) {
      if (data[(y * cw + x) * 4 + 3] > 128) hits.push(x, y);
    }
  }
  const count = hits.length / 2;
  const scale = DM_WIDTH / cw;
  for (let i = 0; i < n; i++) {
    const k = Math.floor(rng() * count) * 2;
    out[i * 3] = (hits[k] - cw / 2) * scale + jitter(rng, 0.012);
    out[i * 3 + 1] = -(hits[k + 1] - ch / 2) * scale + jitter(rng, 0.012);
    out[i * 3 + 2] = jitter(rng, 0.18);
  }
  return out;
}
