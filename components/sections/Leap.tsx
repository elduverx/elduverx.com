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
          aprende en la mano: en diciembre de 2022 escribí mi primera app en Swift y desde entonces
          lo nativo es mi terreno.
        </p>
        <MigrationChart />
      </div>
    </section>
  );
}
