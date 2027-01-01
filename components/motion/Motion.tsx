"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

import { sceneState, type ScenePose } from "@/lib/scene-state";

gsap.registerPlugin(ScrollTrigger, SplitText);

const all = <T extends HTMLElement = HTMLElement>(selector: string) =>
  Array.from(document.querySelectorAll<T>(selector));
const one = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector);
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

type PoseName = "hero" | "web" | "leap" | "apps" | "hidden" | "contact";

/** Dónde está el objeto 3D en cada capítulo (x e y como fracción de la pantalla). */
const POSES: Record<"desktop" | "mobile", Record<PoseName, ScenePose>> = {
  desktop: {
    hero: { x: 0.24, y: 0, scale: 1, alpha: 1 },
    web: { x: -0.2, y: -0.1, scale: 1, alpha: 0.3 },
    leap: { x: 0.25, y: 0.02, scale: 1.05, alpha: 0.9 },
    apps: { x: 0.24, y: 0, scale: 1, alpha: 0.4 },
    hidden: { x: 0, y: 0.75, scale: 1, alpha: 0.09 },
    contact: { x: 0.25, y: 0.04, scale: 0.62, alpha: 0.95 },
  },
  mobile: {
    hero: { x: 0, y: 0.27, scale: 0.9, alpha: 0.32 },
    web: { x: 0, y: 0.25, scale: 1, alpha: 0.16 },
    leap: { x: 0, y: 0.2, scale: 1, alpha: 0.38 },
    apps: { x: 0, y: 0.185, scale: 0.94, alpha: 0.4 },
    hidden: { x: 0, y: 0.75, scale: 1, alpha: 0.07 },
    contact: { x: 0, y: 0.12, scale: 1.25, alpha: 0.2 },
  },
};

const INITIAL = { ...sceneState };

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      // Sin animación: todo el contenido visible y un móvil estático de fondo.
      root.classList.remove("js", "loading");
      Object.assign(sceneState, { stage: 2, phone: 1, alpha: 0.5, x: 0.2, y: 0, scale: 1 });
      return () => {
        Object.assign(sceneState, INITIAL);
      };
    }

    root.dataset.motion = "on";
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: Array<() => void> = [];
    let cancelled = false;

    ScrollTrigger.config({ ignoreMobileResize: true });

    // --- Scroll suave -------------------------------------------------------
    const lenis = new Lenis({ duration: 1.15 });
    lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    });

    // Los enlaces internos pasan por Lenis. Si el destino está fijado (pin),
    // se va a su principio, no al final del espaciador.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const target = one(url.hash);
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      const pinned = ScrollTrigger.getAll().find((st) => st.trigger === target && st.pin);
      lenis.scrollTo(pinned ? pinned.start : target, { duration: 1.6 });
    };
    document.addEventListener("click", onClick, true);
    cleanups.push(() => document.removeEventListener("click", onClick, true));

    const ctx = gsap.context(() => {
      // --- Estados iniciales (el cargador tapa la pantalla hasta que acaben) --
      gsap.set(".hero .line-inner", { yPercent: 110 });
      gsap.set("[data-intro]", { autoAlpha: 0, y: 30 });
      gsap.set(".site-header", { autoAlpha: 0 });

      // --- Barra de progreso --------------------------------------------------
      const bar = document.createElement("div");
      bar.className = "progress";
      bar.innerHTML = "<i></i>";
      document.body.appendChild(bar);
      const barFill = bar.firstElementChild as HTMLElement;
      cleanups.push(() => bar.remove());
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          barFill.style.transform = `scaleX(${self.progress})`;
        },
      });

      // --- "El salto": fijado, con el gráfico y la transformación 3D ----------
      const leapWords = SplitText.create("[data-leap-text]", { type: "words" }).words;
      const squares = all(".chart .sq");
      const leap = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: "#salto", start: "top top", end: "+=190%", pin: true, scrub: 0.7 },
      });
      leap
        .fromTo(leapWords, { opacity: 0.16 }, { opacity: 1, stagger: 0.05, duration: 0.5 }, 0)
        .fromTo(
          squares,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.011, duration: 0.2, ease: "back.out(2)" },
          0.15,
        )
        .fromTo("[data-chart-note]", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.62)
        .to(sceneState, { stage: 2, duration: 1.05, ease: "power2.inOut" }, 0.3)
        .to({}, { duration: 0.2 }, 1.45);
      // En escritorio el móvil sólido aparece ya aquí; en móvil taparía el texto y entra con las apps.
      if (window.matchMedia("(min-width: 900px)").matches) {
        leap.to(sceneState, { phone: 1, duration: 0.3, ease: "power1.out" }, 1.15);
      }

      // --- Apps: fijado, una pantalla por app --------------------------------
      const panels = all("[data-app-panel]");
      const ticks = all("[data-app-tick]");
      const counter = one("[data-apps-index]");
      const appsSection = one("#apps");
      const count = panels.length;
      gsap.set(panels, { autoAlpha: 0, y: 50 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0 });

      let shown = -1;
      const showIndex = (index: number) => {
        if (index === shown) return;
        shown = index;
        if (counter) counter.textContent = String(index + 1).padStart(2, "0");
        ticks.forEach((tick, i) => tick.classList.toggle("on", i <= index));
        appsSection?.style.setProperty("--glow", panels[index].dataset.glow ?? "#d7ed70");
      };
      showIndex(0);

      const appsTimeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "#apps",
          start: "top top",
          end: `+=${count * 95}%`,
          pin: true,
          scrub: 0.6,
        },
        onUpdate: () => showIndex(clamp(Math.round(sceneState.app), 0, count - 1)),
      });
      for (let i = 1; i < count; i++) {
        const t = i - 0.5;
        appsTimeline
          .to(panels[i - 1], { autoAlpha: 0, y: -50, duration: 0.3, ease: "power2.in" }, t - 0.1)
          .fromTo(panels[i], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, t + 0.1)
          .to(sceneState, { app: i, duration: 0.6, ease: "power2.inOut" }, t - 0.2)
          .to(sceneState, { phoneSpin: i % 2 ? 0.42 : -0.42, duration: 0.8, ease: "power2.inOut" }, t - 0.3);
      }
      appsTimeline.to({}, { duration: 0.2 }, count - 0.3);

      // --- Posiciones del objeto 3D según el capítulo ------------------------
      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 900px)", mobile: "(max-width: 899px)" }, (context) => {
        const poses = POSES[context.conditions?.desktop ? "desktop" : "mobile"];
        const travel = (
          trigger: string,
          from: ScenePose,
          to: ScenePose,
          start = "top bottom",
          end = "top top",
          extra: Partial<typeof sceneState> = {},
          extraFrom: Partial<typeof sceneState> = {},
        ) =>
          gsap.fromTo(
            sceneState,
            { ...from, ...extraFrom },
            {
              ...to,
              ...extra,
              ease: "none",
              immediateRender: false,
              scrollTrigger: { trigger, start, end, scrub: 0.8 },
            },
          );

        const isDesktop = Boolean(context.conditions?.desktop);
        const { x, y, scale } = poses.hero;
        Object.assign(sceneState, { x, y, scale });

        travel("#web", poses.hero, poses.web, "top bottom", "top 15%");
        travel("#salto", poses.web, poses.leap);
        travel("#apps", poses.leap, poses.apps, "top bottom", "top top", isDesktop ? {} : { phone: 1 }, isDesktop ? {} : { phone: 0 });
        travel("#catalogo", poses.apps, poses.hidden, "top bottom", "top 35%", { phone: 0 }, { phone: 1 });
        travel("#contacto", poses.hidden, poses.contact, "top 95%", "top 30%", { stage: 3 }, { stage: 2 });
      });

      cleanups.push(() => mm.revert());

      // --- Revelados al hacer scroll -----------------------------------------
      all("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 36,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      all("[data-lines]").forEach((el) => {
        const lines = el.querySelectorAll(".line-inner");
        gsap.set(lines, { yPercent: 110 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 86%",
          once: true,
          onEnter: () => gsap.to(lines, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.1 }),
        });
      });

      all("[data-stagger]").forEach((list) => {
        gsap.from(Array.from(list.children), {
          autoAlpha: 0,
          y: 56,
          duration: 1,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: list, start: "top 84%", once: true },
        });
      });

      all("[data-words]").forEach((el) => {
        const { words } = SplitText.create(el, { type: "words" });
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: true },
          },
        );
      });

      // --- Marquesinas que aceleran con el scroll ----------------------------
      let boost = 0;
      const tweens = all("[data-marquee]").map((el) => {
        const direction = Number(el.dataset.dir) || 1;
        return gsap.fromTo(
          el.querySelector(".marquee-track"),
          { xPercent: direction > 0 ? 0 : -50 },
          { xPercent: direction > 0 ? -50 : 0, ease: "none", duration: 40, repeat: -1 },
        );
      });
      if (tweens.length) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            boost = Math.max(boost, Math.min(Math.abs(self.getVelocity()) / 450, 8));
          },
        });
        const decay = () => {
          boost *= 0.94;
          tweens.forEach((tween) => tween.timeScale(1 + boost));
        };
        gsap.ticker.add(decay);
        cleanups.push(() => gsap.ticker.remove(decay));
      }

      // --- Interacción con puntero fino --------------------------------------
      if (fine) {
        all("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
          el.addEventListener("pointermove", (e) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
          });
          el.addEventListener("pointerleave", () => {
            xTo(0);
            yTo(0);
          });
        });

        all("[data-tilt]").forEach((card) => {
          gsap.set(card, { transformPerspective: 900 });
          const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
          const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
          card.addEventListener("pointermove", (e) => {
            const r = card.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 9);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 9);
          });
          card.addEventListener("pointerleave", () => {
            rx(0);
            ry(0);
          });
        });

        const ring = document.createElement("div");
        ring.className = "cursor";
        document.body.appendChild(ring);
        const cx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
        const cy = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          cx(e.clientX);
          cy(e.clientY);
          ring.classList.add("show");
          ring.classList.toggle("hot", Boolean((e.target as Element).closest("a, button, [data-tilt]")));
        };
        const onLeave = () => ring.classList.remove("show");
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          window.removeEventListener("pointermove", onMove);
          document.documentElement.removeEventListener("pointerleave", onLeave);
          ring.remove();
        });
      }

      // --- Cargador y entrada -------------------------------------------------
      const loader = one("[data-loader]");
      const counterEl = one("[data-loader-count]");
      const progress = { v: 0 };
      const paint = () => {
        if (counterEl) counterEl.textContent = String(Math.round(progress.v));
      };
      const counting = gsap.to(progress, { v: 90, duration: 2, ease: "power2.out", onUpdate: paint });

      const atTop = window.scrollY < window.innerHeight * 0.4;
      const heroAlpha = window.matchMedia("(min-width: 900px)").matches
        ? POSES.desktop.hero.alpha
        : POSES.mobile.hero.alpha;

      const enter = () => {
        if (cancelled) return;
        const tl = gsap.timeline({
          onComplete: () => {
            root.classList.remove("loading");
            lenis.start();
            ScrollTrigger.refresh();
          },
        });
        tl.to(progress, { v: 100, duration: 0.35, ease: "none", onUpdate: paint })
          .add(() => root.classList.remove("loading"))
          .to(loader, { yPercent: -100, duration: 1.1, ease: "expo.inOut" })
          .set(loader, { display: "none" })
          .to(".site-header", { autoAlpha: 1, duration: 0.8, ease: "power2.out" }, "-=0.55")
          .to(".hero .line-inner", { yPercent: 0, duration: 1.5, ease: "expo.out", stagger: 0.12 }, "-=0.85")
          .to("[data-intro]", { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.12 }, "-=1.1");

        if (atTop) {
          tl.to(sceneState, { alpha: heroAlpha, duration: 2.2, ease: "power2.out" }, 0.4).to(
            sceneState,
            { stage: 1, duration: 3.4, ease: "power3.inOut" },
            0.4,
          );
        } else {
          sceneState.stage = 1;
          sceneState.alpha = heroAlpha;
        }
      };

      const stageReady = new Promise<void>((resolve) => {
        if (root.dataset.stage === "ready") return resolve();
        window.addEventListener("stage:ready", () => resolve(), { once: true });
        window.setTimeout(resolve, 5000);
      });
      Promise.all([stageReady, document.fonts?.ready]).then(() => {
        counting.kill();
        enter();
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      ctx.revert();
      delete root.dataset.motion;
      root.classList.remove("loading");
      Object.assign(sceneState, INITIAL);
    };
  }, []);

  return null;
}
