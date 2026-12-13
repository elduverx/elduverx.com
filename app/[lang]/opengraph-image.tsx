import { ImageResponse } from "next/og";

import { brandColors } from "@/lib/brand-image";
import { site } from "@/content/site";
import { defaultLang, isLang, langs, type L } from "@/lib/i18n";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

const lines: L<[string, string]> = {
  es: ["Empecé en la web.", "Hoy hago apps."],
  en: ["I started on the web.", "Today I make apps."],
};

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const raw = (await params).lang;
  const lang = isLang(raw) ? raw : defaultLang;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: brandColors.ink,
          color: brandColors.cream,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 32,
              background: brandColors.lime,
              color: brandColors.ink,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ fontSize: 30, fontWeight: 700 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.02, letterSpacing: -4 }}>{lines[lang][0]}</div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -4,
              color: brandColors.lime,
            }}
          >
            {lines[lang][1]}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <div style={{ color: brandColors.muted }}>Swift · SwiftUI · Apple Watch · Vision Pro</div>
          <div style={{ fontWeight: 700 }}>{site.url.replace(/^https?:\/\//, "")}</div>
        </div>
      </div>
    ),
    size,
  );
}
