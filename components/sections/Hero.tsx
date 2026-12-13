import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Apple, Github, MapPin, Sparkles } from "lucide-react";

import { spotlight } from "@/content/apps";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="hero-section" id="inicio">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> DUVERNEY MURIEL · CREADOR DE PRODUCTOS
        </p>
        <h1>
          No empiezo
          <span>por el código.</span>
          <span className="headline-accent">Empiezo por el porqué.</span>
        </h1>
        <p className="hero-description">
          Una mascota que vive en tu muñeca. Un contrato que deja de ser un laberinto. Un
          entrenamiento que entiende el Apple Watch. Soy Duverney: pregunto antes de escribir la
          primera línea de Swift.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#apps">
            Explora lo que hago <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href={site.links.github} target="_blank" rel="noreferrer">
            <Github size={17} aria-hidden="true" /> Ver GitHub
          </a>
        </div>
        <div className="hero-footnote">
          <MapPin size={15} aria-hidden="true" />
          Creando desde España
          <span className="footnote-divider" />
          <span>SwiftUI · Productos digitales</span>
        </div>
      </div>

      <a
        className="hero-feature"
        href={spotlight.link}
        target="_blank"
        rel="noreferrer"
        aria-label={`Descubre ${spotlight.name} en App Store`}
      >
        <div className="feature-glow" />
        <div className="feature-topline">
          <span className="feature-label">
            <Sparkles size={14} /> CASO 01 · EN MOVIMIENTO
          </span>
          <span className="feature-open">
            <ArrowUpRight size={17} />
          </span>
        </div>
        <div className="feature-art">
          <Image src={spotlight.poster} alt={spotlight.posterAlt} width={430} height={620} priority />
        </div>
        <div className="feature-caption">
          <div>
            <span className="feature-kicker">{spotlight.kicker}</span>
            <strong>{spotlight.name}</strong>
            <span>{spotlight.tagline}</span>
          </div>
          <span className="app-store-pill">
            <Apple size={14} fill="currentColor" /> App Store
          </span>
        </div>
      </a>

      <a className="scroll-cue" href="#apps" aria-label="Desplazarse a mis apps">
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
