import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — Premium Hospitality Group`;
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
          backgroundColor: "#1a1714",
          padding: "80px",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#b8956a",
          }}
        >
          Priyaanshii Tasteworks
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#faf7f2",
          }}
        >
          <div style={{ fontSize: 76, lineHeight: 1.05 }}>
            Crafted hospitality,
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.05 }}>across three houses.</div>
          <div
            style={{
              marginTop: 36,
              fontSize: 28,
              letterSpacing: 2,
              color: "rgba(250,247,242,0.7)",
              fontFamily: "sans-serif",
            }}
          >
            Sukoon Tea Point · Apna Adda · Priyaanshii Catering & Events
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
