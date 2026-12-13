import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  intro: string;
  /** Título de la sección; admite `<br />` y `<span>` para el trozo en gris. */
  children: ReactNode;
}

export function SectionHeading({ eyebrow, intro, children }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{children}</h2>
      </div>
      <p className="section-intro">{intro}</p>
    </div>
  );
}
