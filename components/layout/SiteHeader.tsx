import Link from "next/link";

import { site, siteText } from "@/content/site";
import { homePath, sectionHref, type L, type Lang } from "@/lib/i18n";
import { Brand } from "./Brand";
import { LangSwitch } from "./LangSwitch";

const copy: L<{ home: string; cta: string; nav: string }> = {
  es: { home: "inicio", cta: "Hablemos", nav: "Navegación principal" },
  en: { home: "home", cta: "Let's talk", nav: "Main navigation" },
};

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <header className="site-header">
      <Brand href={sectionHref(lang, "inicio")} label={`${site.name}, ${t.home}`} />
      <nav className="main-nav" aria-label={t.nav}>
        {siteText[lang].nav.map((item) => (
          <Link key={item.id} href={sectionHref(lang, item.id)}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="header-right">
        <LangSwitch lang={lang} />
        <Link className="header-cta" href={`${homePath(lang)}#contacto`}>
          {site.available && <i className="pulse" aria-hidden="true" />}
          {t.cta}
        </Link>
      </div>
    </header>
  );
}
