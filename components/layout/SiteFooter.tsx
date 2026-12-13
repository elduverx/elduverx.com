import Link from "next/link";

import { site, siteText } from "@/content/site";
import type { L, Lang } from "@/lib/i18n";

const copy: L<{ nav: string; privacy: string; built: string }> = {
  es: { nav: "Páginas legales", privacy: "Privacidad", built: "Hecho con Next.js, GSAP y Three.js" },
  en: { nav: "Legal pages", privacy: "Privacy (ES)", built: "Built with Next.js, GSAP and Three.js" },
};

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <footer className="site-footer">
      <span>
        © {new Date().getFullYear()} {site.name} · {siteText[lang].location}
      </span>
      {/* Las páginas legales y de soporte de las apps están solo en español. */}
      <nav aria-label={t.nav}>
        <Link href="/privacy-policy" hrefLang="es">
          {t.privacy}
        </Link>
        <Link href="/teleprompter" hrefLang="es">
          Teleprompter
        </Link>
        <Link href="/privacy" hrefLang="es">
          Organizate
        </Link>
      </nav>
      <span>{t.built}</span>
    </footer>
  );
}
