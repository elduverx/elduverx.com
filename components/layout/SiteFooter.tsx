import Link from "next/link";

import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>
        © {new Date().getFullYear()} {site.name} · {site.location}
      </span>
      <nav aria-label="Páginas legales">
        <Link href="/privacy-policy">Privacidad</Link>
        <Link href="/teleprompter">Teleprompter</Link>
        <Link href="/privacy">Organizate</Link>
      </nav>
      <span>Hecho con Next.js, GSAP y Three.js</span>
    </footer>
  );
}
