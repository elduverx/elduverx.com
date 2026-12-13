import type { ReactNode } from "react";

/** Una línea de titular con máscara: GSAP desliza `.line-inner` desde abajo. */
export function Line({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`line ${className}`.trim()}>
      <span className="line-inner">{children}</span>
    </span>
  );
}
