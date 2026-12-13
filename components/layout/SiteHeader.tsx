import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
      <Link className="header-contact" href="/#contacto">
        Hablemos <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </header>
  );
}
