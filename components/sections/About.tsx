import { skillsBefore, skillsNow } from "@/content/skills";
import type { L, Lang } from "@/lib/i18n";
import { CvDownload } from "@/components/ui/CvDownload";

const copy: L<{ chapter: string; text: string; now: string; before: string; sr: (now: string, before: string) => string }> = {
  es: {
    chapter: "Quién",
    text: "Soy desarrollador de apps y creador independiente. También he colaborado en productos de clientes: me gusta llevar cada idea de principio a fin, cuidar los detalles y aprovechar bien cada plataforma. Y cuando el proyecto pide web, la sigo haciendo.",
    now: "Ahora",
    before: "Antes",
    sr: (now, before) => `Herramientas de ahora: ${now}. Herramientas de antes: ${before}.`,
  },
  en: {
    chapter: "About",
    text: "I'm an app developer and independent maker. I've also worked on client products: I like to take every idea from start to finish, sweat the details and make the most of each platform. And when a project calls for the web, I still do that too.",
    now: "Now",
    before: "Before",
    sr: (now, before) => `Tools now: ${now}. Tools before: ${before}.`,
  },
};

function MarqueeRow({ label, items, dir }: { label: string; items: readonly string[]; dir: 1 | -1 }) {
  return (
    <div className="marquee" data-marquee data-dir={dir}>
      <span className="marquee-label">{label}</span>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copyIndex) =>
          items.map((item) => (
            <span className="marquee-item" key={`${copyIndex}-${item}`}>
              {item}
              <i />
            </span>
          )),
        )}
      </div>
    </div>
  );
}

export function About({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section className="about" id="sobre-mi">
      <p className="chapter" data-reveal>
        <span>07</span> {t.chapter}
      </p>

      <p className="about-text" data-words>
        {t.text}
      </p>

      <CvDownload lang={lang} />

      <div className="marquees">
        <p className="sr-only">{t.sr(skillsNow.join(", "), skillsBefore.join(", "))}</p>
        <MarqueeRow label={t.now} items={skillsNow} dir={1} />
        <MarqueeRow label={t.before} items={skillsBefore} dir={-1} />
      </div>
    </section>
  );
}
