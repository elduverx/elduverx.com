import { ArrowUpRight } from "lucide-react";

import { site } from "@/content/site";
import { Line } from "@/components/ui/Line";

const socials = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "App Store", href: site.links.appStore },
];

export function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="contact-inner">
        <p className="chapter" data-reveal>
          <span>07</span> Hablemos
        </p>
        <h2 className="display" data-lines>
          <Line>Hagamos algo</Line>
          <Line>
            que <em>merezca</em> existir.
          </Line>
        </h2>
        <p className="lede" data-reveal>
          Siempre es buen momento para empezar una conversación sobre un producto nuevo.
        </p>

        <a className="mail" href={`mailto:${site.email}`} data-reveal data-magnetic>
          {site.email}
          <ArrowUpRight size={34} aria-hidden="true" />
        </a>

        <ul className="socials" data-reveal>
          {socials.map((social) => (
            <li key={social.label}>
              <a className="btn btn-ghost" href={social.href} target="_blank" rel="noreferrer" data-magnetic>
                {social.label} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        {site.available && (
          <p className="status" data-reveal>
            <i /> Disponible para nuevos proyectos
          </p>
        )}
      </div>
    </section>
  );
}
