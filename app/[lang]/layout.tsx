import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import "@/styles/index.css";
import { site, siteText } from "@/content/site";
import { defaultLang, htmlLang, isLang, langs, ogLocale, type Lang } from "@/lib/i18n";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

type Params = Promise<{ lang: string }>;

/** Un segmento que no es un idioma (por ejemplo /foo) se trata como español y acaba en el 404. */
const resolveLang = (value: string): Lang => (isLang(value) ? value : defaultLang);

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  const text = siteText[lang];

  return {
    metadataBase: new URL(site.url),
    title: { default: text.title, template: `%s | ${site.name}` },
    description: text.description,
    keywords: text.keywords,
    authors: [{ name: site.name }],
    creator: site.name,
    publisher: site.name,
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      alternateLocale: ogLocale[lang === "es" ? "en" : "es"],
      siteName: text.siteName,
      title: text.title,
      description: text.shortDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: text.title,
      description: text.shortDescription,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0a09",
  colorScheme: "dark",
};

/**
 * Marca la página como "con JS" antes de pintar para que el cargador tape la
 * pantalla desde el primer fotograma. Si la animación no arranca, a los 9 s se
 * quita la marca y la web queda utilizable. Con "reducir movimiento" no se activa.
 */
const bootScript = `(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("js","loading");setTimeout(function(){if(!d.dataset.motion){d.classList.remove("js","loading")}},9000)})()`;

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Params }>) {
  const lang = resolveLang((await params).lang);

  return (
    <html
      lang={htmlLang[lang]}
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
