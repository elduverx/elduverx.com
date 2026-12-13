import Link from "next/link";

import { site } from "@/content/site";

interface BrandProps {
  href?: string;
  label?: string;
  className?: string;
}

export function Brand({ href = "/", label, className = "" }: BrandProps) {
  return (
    <Link className={`brand ${className}`.trim()} href={href} aria-label={label}>
      <span className="brand-mark">{site.initials}</span>
      <span>{site.name}</span>
    </Link>
  );
}
