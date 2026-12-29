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
          background: "#000000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={900} height={152} viewBox={`0 0 ${WORDMARK.w} ${WORDMARK.h}`}>
          <path fill="#ffffff" fillRule="evenodd" d={WORDMARK.d} />
        </svg>
      </div>
    ),
    size,
  );
}
