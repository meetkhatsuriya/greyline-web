import { ImageResponse } from "next/og";
import { WORDMARK } from "@/components/brand/paths";

export const alt = "Greyline Web: Design. Build. Launch.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0a0a0a", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <svg width={489} height={83} viewBox={`0 0 ${WORDMARK.w} ${WORDMARK.h}`}>
          <path fill="#f3f1ec" fillRule="evenodd" d={WORDMARK.d} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, color: "#f3f1ec", lineHeight: 1.02, letterSpacing: -2, fontFamily: "serif" }}>Design. Build. Launch.</div>
          <div style={{ fontSize: 76, color: "#8a857c", lineHeight: 1.02, letterSpacing: -2, fontFamily: "serif" }}>Websites, live in about a week.</div>
          <div style={{ marginTop: 36, height: 1, width: 1056, background: "#2e2d2b" }} />
          <div style={{ marginTop: 24, fontSize: 22, color: "#b5b0a6", letterSpacing: 3 }}>WEBSITES · SHOPIFY STORES · DIGITAL MARKETING · LEAD GENERATION · AUTOMATION</div>
        </div>
      </div>
    ),
    size,
  );
}
