
import { ImageResponse } from "next/og";

export const alt = "Omar CM | Software Developer";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px",
          background: "#090a0c",
          color: "#e5e7eb",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 55,
            left: 90,
            width: 1020,
            height: 520,
            border: "1px solid #41464f",
            borderRadius: 18,
          }}
        />

        <div
          style={{
            color: "#9ca3af",
            fontSize: 24,
            letterSpacing: 7,
            marginBottom: 35,
          }}
        >
          PORTFOLIO / 2026
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 94,
            fontWeight: 700,
            letterSpacing: -4,
          }}
        >
          OMAR CM<span style={{ color: "#737b89" }}>.</span>
        </div>

        <div
          style={{
            width: 100,
            height: 5,
            background: "#9ca3af",
            marginTop: 35,
            marginBottom: 35,
          }}
        />

        <div
          style={{
            fontSize: 35,
            color: "#d1d5db",
          }}
        >
          Software Developer
        </div>

        <div
          style={{
            fontSize: 25,
            color: "#858b96",
            marginTop: 15,
          }}
        >
          Full-Stack Development & Artificial Intelligence
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 65,
            right: 95,
            fontSize: 19,
            color: "#6b7280",
          }}
        >
          omar-portfolio-seven-zeta.vercel.app
        </div>
      </div>
    ),
    size,
  );
}
