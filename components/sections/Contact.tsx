import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { site } from "@/content/site";
import type { L, Lang } from "@/lib/i18n";
import { CvDownload } from "@/components/ui/CvDownload";
import { Line } from "@/components/ui/Line";

const copy: L<{ chapter: string; l1: string; l2: ReactNode; lede: string; apple: string; status: string }> = {
  es: {
    chapter: "Hablemos",
    l1: "Hagamos algo",
    l2: (
      <>
        que <em>merezca</em> existir.
      </>
    ),
    lede: "Siempre es buen momento para empezar una conversación sobre un producto nuevo.",
    apple: "Perfil en Apple",
    status: "Disponible para nuevos proyectos",
  },
  en: {
    chapter: "Let's talk",
    l1: "Let's build something",
    l2: (
      <>
        that <em>deserves</em> to exist.
      </>
    ),
    lede: "It's always a good time to start a conversation about a new product.",
    apple: "Apple profile",
    status: "Available for new projects",
  },
};

export function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const socials = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: t.apple, href: site.links.appStore },
  ];

  return (
    <section className="contact" id="contacto">
      <div className="contact-inner">
        <p className="chapter" data-reveal>
          <span>08</span> {t.chapter}
        </p>
        <h2 className="display" data-lines>
          <Line>{t.l1}</Line>
          <Line>{t.l2}</Line>
        </h2>
        <p className="lede" data-reveal>
          {t.lede}
        </p>

        <a className="mail" href={`mailto:${site.email}`} data-reveal data-magnetic>
          {site.email}
          <ArrowUpRight size={34} aria-hidden="true" />
        </a>

        <div className="socials" data-reveal>
          <CvDownload lang={lang} variant="inline" />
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
            <i /> {t.status}
          </p>
        )}
      </div>
    </section>
  );
}
