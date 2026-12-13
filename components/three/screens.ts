import * as THREE from "three";

import type { AppEntry } from "@/content/apps";
import type { L, Lang } from "@/lib/i18n";

const storeLabel: L = { es: "Ver en App Store", en: "View on the App Store" };

const W = 640;
const H = 1383; // misma proporción que la pantalla del iPhone 3D

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawScreen(app: AppEntry, icon: HTMLImageElement, font: string, lang: Lang): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const cx = W / 2;
  const cy = 600;

  // Fondo con el color de la app
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, app.screen.base);
  bg.addColorStop(0.6, app.screen.base);
  bg.addColorStop(1, app.screen.glow);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const halo = ctx.createRadialGradient(cx, cy, 20, cx, cy, 420);
  halo.addColorStop(0, `${app.screen.glow}aa`);
  halo.addColorStop(1, `${app.screen.glow}00`);
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, H);

  // Barra de estado
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  ctx.font = `600 31px ${font}`;
  ctx.textAlign = "left";
  ctx.fillText("9:41", 66, 82);
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, W - 214 + i * 12, 90 - (i + 1) * 6, 8, (i + 1) * 6 + 4, 2);
    ctx.fill();
  }
  roundRect(ctx, W - 128, 66, 58, 28, 8);
  ctx.globalAlpha = 0.4;
  ctx.fill();
  ctx.globalAlpha = 1;
  roundRect(ctx, W - 124, 70, 44, 20, 5);
  ctx.fill();

  // Icono
  const size = 300;
  ctx.save();
  ctx.shadowColor = `${app.screen.glow}cc`;
  ctx.shadowBlur = 90;
  ctx.shadowOffsetY = 24;
  roundRect(ctx, cx - size / 2, cy - size / 2, size, size, 70);
  ctx.fillStyle = app.screen.base;
  ctx.fill();
  ctx.restore();
  ctx.save();
  roundRect(ctx, cx - size / 2, cy - size / 2, size, size, 70);
  ctx.clip();
  ctx.drawImage(icon, cx - size / 2, cy - size / 2, size, size);
  ctx.restore();

  // Nombre y categoría
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  ctx.font = `700 82px ${font}`;
  ctx.fillText(app.title, cx, 905);
  ctx.globalAlpha = 0.62;
  ctx.font = `500 25px ${font}`;
  ctx.fillText(app.category[lang].split("·")[0].trim().toUpperCase(), cx, 972);
  ctx.globalAlpha = 1;

  // Botón "App Store"
  roundRect(ctx, cx - 150, 1130, 300, 76, 38);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.font = `600 28px ${font}`;
  ctx.fillText(storeLabel[lang], cx, 1168);

  // Indicador de inicio
  roundRect(ctx, cx - 100, 1340, 200, 10, 5);
  ctx.globalAlpha = 0.8;
  ctx.fill();
  ctx.globalAlpha = 1;

  return canvas;
}

/** Una textura por app: su pantalla de inicio con el icono real. */
export async function makeScreens(apps: AppEntry[], lang: Lang): Promise<THREE.CanvasTexture[]> {
  const font = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
  await document.fonts?.ready;
  const icons = await Promise.all(apps.map((app) => loadImage(app.image)));
  return apps.map((app, i) => {
    const texture = new THREE.CanvasTexture(drawScreen(app, icons[i], font, lang));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  });
}
