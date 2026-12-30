import { ImageResponse } from "next/og";
import { WORDMARK } from "@/components/brand/paths";

export const alt = "Greyline Web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "radial-gradient(90% 120% at 50% 0%, #1c1c1c 0%, #0a0a0a 60%, #050505 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 36,
        }}
      >
        <svg width={900} height={152} viewBox={`0 0 ${WORDMARK.w} ${WORDMARK.h}`}>
          <path fill="#ffffff" fillRule="evenodd" d={WORDMARK.d} />
        </svg>
        <div style={{ width: 120, height: 1, background: "#8a8a8a" }} />
        <div style={{ color: "#c2c2c2", fontSize: 26, letterSpacing: 6, textTransform: "uppercase" }}>Design. Build. Launch.</div>
      </div>
    ),
    size,
  );
}
