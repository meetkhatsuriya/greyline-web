import { ImageResponse } from "next/og";
import { MARK } from "@/components/brand/paths";

export const alt = "Greyline Web: Design. Build. Launch. Automate.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont(url: string) {
  const res = await fetch(url);
  return res.arrayBuffer();
}

export default async function OgImage() {
  const [playfair, geist, geistMedium] = await Promise.all([
    loadFont("https://cdn.jsdelivr.net/fontsource/fonts/playfair-display@latest/latin-400-normal.woff"),
    loadFont("https://cdn.jsdelivr.net/fontsource/fonts/geist-sans@latest/latin-400-normal.woff"),
    loadFont("https://cdn.jsdelivr.net/fontsource/fonts/geist-sans@latest/latin-500-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          fontFamily: "Geist",
        }}
      >
        <svg
          width={700}
          height={756}
          viewBox={`0 0 ${MARK.w} ${MARK.h}`}
          style={{ position: "absolute", right: -260, top: -63 }}
        >
          <path fill="#e8e6e1" fillRule="evenodd" d={MARK.d} />
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "80px 0 0 80px",
            width: 760,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 500, color: "#8a857c", letterSpacing: 2 }}>
            GREYLINE WEB
          </div>
          <div
            style={{
              marginTop: 105,
              fontSize: 72,
              lineHeight: 1.18,
              color: "#f3f1ec",
              fontFamily: "Playfair Display",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div>Design. Build.</div>
            <div style={{ color: "#8a857c" }}>Launch. Automate.</div>
          </div>
          <div style={{ marginTop: 52, height: 1, width: 220, background: "#5a5650" }} />
          <div style={{ marginTop: 30, fontSize: 24, color: "#d2cec6" }}>
            Websites · Shopify · AI Automation
          </div>
          <div style={{ marginTop: 14, fontSize: 22, color: "#8a857c" }}>
            27 websites in 7 countries
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Playfair Display", data: playfair, weight: 400, style: "normal" },
        { name: "Geist", data: geist, weight: 400, style: "normal" },
        { name: "Geist", data: geistMedium, weight: 500, style: "normal" },
      ],
    },
  );
}
