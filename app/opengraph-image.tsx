import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "OOTD Cross Borders — Outfit Of The Day 🇧🇩";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const [photo, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/products/accordion-trouser.jpg")),
    readFile(join(process.cwd(), "public/brand/logo-mark.png")),
  ]);
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 64, gap: 56, background: "#0b0a09", color: "#f5f1ea" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", background: "#f5f3ee", padding: "12px 20px", borderRadius: 14, width: 200 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={160} height={68} style={{ objectFit: "contain" }} alt="" />
          </div>
          <div style={{ fontSize: 78, lineHeight: 0.98, marginTop: 38, fontWeight: 700, letterSpacing: -3 }}>
            Bringing worldwide fashion.
          </div>
          <div style={{ fontSize: 26, marginTop: 26, color: "#c8a97e" }}>
            Outfit Of The Day · Preorder Based · Estd. 2023
          </div>
          <div style={{ fontSize: 22, marginTop: 12, color: "#9a9186" }}>
            @ootd.cross_borders · @ootd.extrass_
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={410} height={500} style={{ objectFit: "cover", borderRadius: 28 }} alt="" />
      </div>
    ),
    size,
  );
}
