import { ArrowUpRight } from "lucide-react";

import { site } from "@/content/site";
import { CvDownload } from "@/components/ui/CvDownload";
import { Line } from "@/components/ui/Line";

const socials = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "Perfil en Apple", href: site.links.appStore },
];

export function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="contact-inner">
        <p className="chapter" data-reveal>
          <span>08</span> Hablemos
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

        <div className="socials" data-reveal>
          <CvDownload variant="inline" />
        </div>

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
