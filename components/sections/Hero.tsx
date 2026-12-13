import { ArrowDown, Download } from "lucide-react";

import { site } from "@/content/site";
import { storeApps } from "@/content/store";
import { cvFiles } from "@/content/cv";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { Line } from "@/components/ui/Line";

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <p className="eyebrow" data-intro>
        <span className="dot" />
        {site.name} · Desarrollador iOS independiente
      </p>

      <h1 className="hero-title">
        <Line className="hero-pre">
          Empecé en la <em>web</em>.
        </Line>
        <Line className="hero-main">Hoy hago</Line>
        <Line className="hero-main">
          <em>apps</em>.
        </Line>
      </h1>

      <div className="hero-bottom">
        <div className="hero-copy" data-intro>
          <p className="hero-sub">
            Soy Duverney, desarrollador en Valencia. Pasé de crear webs para negocios reales a
            diseñar, programar y publicar apps nativas para iPhone, Apple Watch y Vision Pro.
          </p>
          <div className="hero-actions">
            <a className="btn btn-lime" href="#apps" data-magnetic>
              Ver mis apps <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={site.links.github} target="_blank" rel="noreferrer" data-magnetic>
              <GithubIcon /> GitHub
            </a>
            <a
              className="btn btn-ghost"
              href={cvFiles[0].href}
              download={cvFiles[0].download}
              data-magnetic
            >
              <Download size={16} aria-hidden="true" /> CV
            </a>
          </div>
        </div>

        <div className="hero-meta" data-intro>
          <span>{site.location}</span>
          <a className="hero-count" href="#catalogo">
            {storeApps.length} apps en la App Store
          </a>
          <span>Swift · SwiftUI · watchOS · visionOS</span>
          <span className="scroll-cue">
            Scroll <i />
          </span>
        </div>
      </div>
    </section>
  );
}
