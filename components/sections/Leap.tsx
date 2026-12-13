import type { ReactNode } from "react";

import type { L, Lang } from "@/lib/i18n";
import { MigrationChart } from "@/components/ui/MigrationChart";

const copy: L<{ chapter: string; text: ReactNode }> = {
  es: {
    chapter: "El salto",
    text: (
      <>
        Me importa tanto el <em>cómo funciona</em> como el <em>cómo se siente</em>. Y eso se aprende en la mano:
        por eso me pasé a lo nativo, y hoy lo mío es Swift.
      </>
    ),
  },
  en: {
    chapter: "The leap",
    text: (
      <>
        I care as much about <em>how it works</em> as about <em>how it feels</em>. And that is learned in the hand:
        that&apos;s why I moved to native, and today my thing is Swift.
      </>
    ),
  },
};

export function Leap({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section className="leap" id="salto">
      <div className="leap-inner">
        <p className="chapter">
          <span>02</span> {t.chapter}
        </p>
        <p className="leap-text" data-leap-text>
          {t.text}
        </p>
        <MigrationChart lang={lang} />
      </div>
    </section>
  );
}
