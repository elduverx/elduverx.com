import Link from "next/link";

import { site } from "@/content/site";
import { Brand } from "./Brand";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Brand href="/#inicio" label={`${site.name}, inicio`} />
      <nav className="main-nav" aria-label="Navegación principal">
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" href="/#contacto">
        {site.available && <i className="pulse" aria-hidden="true" />}
        Hablemos
      </Link>
    </header>
  );
}
