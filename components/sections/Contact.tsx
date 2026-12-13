import { Mail } from "lucide-react";

import { site } from "@/content/site";

export function Contact() {
  return (
    <section className="contact-section" id="contacto">
      <div className="contact-orb" />
      <p className="eyebrow">¿TIENES UNA IDEA?</p>
      <h2>
        Hagamos algo
        <br />
        <span>que merezca existir.</span>
      </h2>
      <p>Siempre es buen momento para empezar una conversación sobre un producto nuevo.</p>
      <a className="button button-light" href={`mailto:${site.email}`}>
        <Mail size={17} aria-hidden="true" /> Escríbeme
      </a>
    </section>
  );
}
