import { ImageResponse } from "next/og";

import { brandColors } from "@/lib/brand-image";
import { site } from "@/content/site";

export const alt = site.siteName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: brandColors.paper,
          color: brandColors.ink,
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
              border: `3px solid ${brandColors.ink}`,
              background: brandColors.lime,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ fontSize: 30, fontWeight: 700 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.02, letterSpacing: -4 }}>
            Apps iOS y
          </div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -4,
              color: brandColors.accent,
            }}
          >
            productos digitales.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <div>Swift · SwiftUI · Apple Watch · Vision Pro</div>
          <div style={{ fontWeight: 700 }}>{site.url.replace(/^https?:\/\//, "")}</div>
        </div>
      </div>
    ),
    size,
  );
}
