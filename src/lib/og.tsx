import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "./site";

// Per-page social share images (Open Graph / X), rendered at build time from
// each page's own headline, so they can never drift from the page.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (w: number) => readFile(join(process.cwd(), `node_modules/@fontsource/manrope/files/manrope-latin-${w}-normal.woff`));

export async function ogImage({ eyebrow, title, accent }: { eyebrow: string; title: string; accent?: string }) {
  const [regular, bold] = await Promise.all([font(500), font(800)]);
  const long = (title + (accent ?? "")).length > 70;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "72px 84px", background: "#0f1222", color: "#fff", fontFamily: "Manrope", position: "relative" }}>
        <div style={{ position: "absolute", left: 200, top: -300, width: 900, height: 560, borderRadius: 9999, background: "#6847f5", opacity: 0.45, filter: "blur(120px)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 800 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "linear-gradient(135deg,#9c7fff,#5236e0)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="34" height="34" viewBox="0 0 32 32">
              <path d="M8.5 9v9.5a7.5 7.5 0 0 0 15 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
          {SITE_NAME}
        </div>
        <div style={{ marginTop: 64, fontSize: 24, fontWeight: 800, letterSpacing: 4, textTransform: "uppercase", color: "#bba7ff" }}>{eyebrow}</div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", fontSize: long ? 58 : 70, lineHeight: 1.06, letterSpacing: -2, fontWeight: 800, maxWidth: 1030 }}>
          <span>{title}</span>
          {accent && <span style={{ fontWeight: 500, color: "#c9bbff" }}>{accent}</span>}
        </div>
        <div style={{ marginTop: "auto", fontSize: 26, color: "#a3a5bf" }}>No code · No browser extension · Free plan</div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Manrope", data: regular, weight: 500 }, { name: "Manrope", data: bold, weight: 800 }] },
  );
}
