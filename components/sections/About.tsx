import { skillsBefore, skillsNow } from "@/content/skills";
import { CvDownload } from "@/components/ui/CvDownload";

function MarqueeRow({ label, items, dir }: { label: string; items: readonly string[]; dir: 1 | -1 }) {
  return (
    <div className="marquee" data-marquee data-dir={dir}>
      <span className="marquee-label">{label}</span>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) =>
          items.map((item) => (
            <span className="marquee-item" key={`${copy}-${item}`}>
              {item}
              <i />
            </span>
          )),
        )}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="about" id="sobre-mi">
      <p className="chapter" data-reveal>
        <span>07</span> Quién
      </p>

      <p className="about-text" data-words>
        Soy desarrollador de apps y creador independiente. También he colaborado en productos de
        clientes: me gusta llevar cada idea de principio a fin, cuidar los detalles y aprovechar
        bien cada plataforma. Y cuando el proyecto pide web, la sigo haciendo.
      </p>

      <CvDownload />

      <div className="marquees">
        <p className="sr-only">
          Herramientas de ahora: {skillsNow.join(", ")}. Herramientas de antes: {skillsBefore.join(", ")}.
        </p>
        <MarqueeRow label="Ahora" items={skillsNow} dir={1} />
        <MarqueeRow label="Antes" items={skillsBefore} dir={-1} />
      </div>
    </section>
  );
}
