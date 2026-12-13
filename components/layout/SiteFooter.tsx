import { Github, Linkedin, Mail } from "lucide-react";

import { site } from "@/content/site";
import { Brand } from "./Brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Brand href="/#inicio" className="footer-brand" />
      <span className="footer-note">
        Diseñado y construido con cuidado · © {new Date().getFullYear()}
      </span>
      <div className="footer-socials">
        <a href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={18} />
        </a>
        <a href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={18} />
        </a>
        <a href={`mailto:${site.email}`} aria-label="Email">
          <Mail size={18} />
        </a>
      </div>
    </footer>
  );
}
