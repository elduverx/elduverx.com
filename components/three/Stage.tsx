"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { apps } from "@/content/apps";
import type { Lang } from "@/lib/i18n";
import { sceneState } from "@/lib/scene-state";
import { createParticles } from "./particles";
import { createPhone } from "./phone";
import { makeScreens } from "./screens";
import { buildCloud, buildPhone, buildText, buildWindow, DM_WIDTH, mulberry32, PHONE, WINDOW } from "./shapes";

const FOV = 35;
const CAMERA_Z = 9;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export default function Stage({ lang }: { lang: Lang }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const small = window.innerWidth < 900;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const signalReady = () => {
      document.documentElement.dataset.stage = "ready";
      window.dispatchEvent(new Event("stage:ready"));
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, powerPreference: "high-performance" });
    } catch {
      document.documentElement.classList.add("no-webgl");
      signalReady();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.setClearColor(0x0a0a09, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 60);
    camera.position.z = CAMERA_Z;

    // Luces: una principal y dos de color para el borde del titanio
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(3, 4, 6);
    const lime = new THREE.PointLight(0xd7ed70, 28, 14);
    lime.position.set(-3.5, 1.5, 3);
    const orange = new THREE.PointLight(0xff5a36, 22, 14);
    orange.position.set(3.5, -2.5, 1.5);
    scene.add(key, lime, orange);

    const root = new THREE.Group();
    scene.add(root);

    // Partículas
    const rng = mulberry32(20221212);
    const count = small ? 5200 : 11000;
    const particles = createParticles(
      count,
      [buildCloud(count, rng), buildWindow(count, rng), buildPhone(count, rng), buildText("DM", count, rng)],
      rng,
    );
    root.add(particles.points);

    // Estado de layout
    const view = { w: 1, h: 1, fitWindow: 1, fitPhone: 1, fitText: 1 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let phone: ReturnType<typeof createPhone> | null = null;
    let textures: THREE.Texture[] = [];
    let disposed = false;

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const visibleH = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAMERA_Z;
      view.h = visibleH;
      view.w = visibleH * camera.aspect;
      view.fitWindow = clamp((view.w * 0.94) / (WINDOW.w + 0.4), 0.38, 0.92);
      view.fitPhone = clamp((visibleH * (camera.aspect < 1 ? 0.5 : 0.62)) / PHONE.h, 0.5, 1.25);
      view.fitText = clamp((view.w * 0.9) / (DM_WIDTH + 0.4), 0.3, 1.3);
      particles.material.uniforms.uScale.value = renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
    }

    function onPointerMove(e: PointerEvent) {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    }
    function onPointerLeave() {
      pointer.tx = 0;
      pointer.ty = 0;
      particles.material.uniforms.uMouse.value.set(999, 999, 0);
    }

    const startedAt = performance.now();
    function tick() {
      const state = sceneState;
      const t = reduceMotion ? 0 : (performance.now() - startedAt) / 1000;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const s = state.stage;
      const fit = s < 1 ? view.fitWindow : s < 2 ? lerp(view.fitWindow, view.fitPhone, s - 1) : lerp(view.fitPhone, view.fitText, clamp(s - 2, 0, 1));

      root.position.set(state.x * view.w, state.y * view.h, 0);
      root.scale.setScalar(state.scale * fit);

      // La ventana nace girada y se endereza al convertirse en móvil.
      const baseY = s < 1 ? -0.38 : s < 2 ? lerp(-0.38, 0, s - 1) : 0;
      const idle = s < 2.5 ? Math.sin(t * 0.4) * 0.05 : 0;
      root.rotation.y = baseY + idle + pointer.x * (s > 2.5 ? 0.08 : 0.28);
      root.rotation.x = (s < 1 ? 0.08 : 0) - pointer.y * (s > 2.5 ? 0.05 : 0.16);

      const u = particles.material.uniforms;
      u.uStage.value = s;
      u.uAlpha.value = state.alpha;
      u.uTime.value = t;
      if (!small) u.uMouse.value.set(pointer.x * (view.w / 2), pointer.y * (view.h / 2), 0);

      phone?.update({ app: state.app, opacity: state.phone, spin: state.phoneSpin, time: t, px: pointer.x, py: pointer.y });

      renderer.render(scene, camera);
    }

    function onVisibility() {
      renderer.setAnimationLoop(document.hidden ? null : tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    renderer.setAnimationLoop(tick);

    makeScreens(apps, lang)
      .then((screens) => {
        if (disposed) {
          screens.forEach((texture) => texture.dispose());
          return;
        }
        textures = screens;
        phone = createPhone(screens);
        root.add(phone.group);
      })
      .catch(() => undefined)
      .finally(() => {
        // Esperamos al primer fotograma completo antes de quitar el cargador.
        requestAnimationFrame(() => requestAnimationFrame(signalReady));
      });

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      particles.geometry.dispose();
      particles.material.dispose();
      phone?.dispose();
      textures.forEach((texture) => texture.dispose());
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- la escena se crea una vez; el idioma no cambia en la página
  }, []);

  return <canvas ref={canvasRef} className="stage-canvas" />;
}
