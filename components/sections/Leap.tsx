import { MigrationChart } from "@/components/ui/MigrationChart";

export function Leap() {
  return (
    <section className="leap" id="salto">
      <div className="leap-inner">
        <p className="chapter">
          <span>02</span> El salto
        </p>
        <p className="leap-text" data-leap-text>
          Me importa tanto el <em>cómo funciona</em> como el <em>cómo se siente</em>. Y eso se
          aprende en la mano: por eso me pasé a lo nativo, y hoy lo mío es Swift.
        </p>
        <MigrationChart />
      </div>
    </section>
  );
}
