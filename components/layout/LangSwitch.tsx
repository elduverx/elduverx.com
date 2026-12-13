import { homePath, langs, type Lang, type L } from "@/lib/i18n";

const labels: L<{ aria: string; names: L }> = {
  es: { aria: "Idioma", names: { es: "Español", en: "Inglés" } },
  en: { aria: "Language", names: { es: "Spanish", en: "English" } },
};

/**
 * Selector ES | EN. Usa enlaces normales (carga completa) para que cada idioma
 * arranque con su propia escena y sus textos.
 */
export function LangSwitch({ lang }: { lang: Lang }) {
  const t = labels[lang];

  return (
    <div className="lang-switch" role="group" aria-label={t.aria}>
      {langs.map((code) => (
        <a
          key={code}
          href={homePath(code)}
          lang={code}
          hrefLang={code}
          title={t.names[code]}
          aria-current={code === lang ? "true" : undefined}
          className={code === lang ? "on" : undefined}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
