import { ImageResponse } from "next/og";
import { SITE, SITE_URL } from "@/lib/site";

export const alt = `${SITE.brand} — La Paz, Baja California Sur`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const host = new URL(SITE_URL).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          background: "#08090a",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #26292e",
            paddingBottom: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              color: "#969aa3",
              fontSize: 20,
              letterSpacing: 4,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#f5f5f5",
              }}
            />
            <span>LA PAZ, BCS · DESARROLLO WEB</span>
          </div>
          <div style={{ color: "#969aa3", fontSize: 18 }}>{host}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 78,
              fontWeight: 600,
              letterSpacing: -3,
              lineHeight: 1.04,
            }}
          >
            <span>{SITE.person}</span>
            <span style={{ color: "#969aa3" }}>.</span>
          </div>

          <div
            style={{
              fontSize: 34,
              color: "#c9ccd1",
              lineHeight: 1.3,
              maxWidth: "900px",
            }}
          >
            Sitios web claros, rápidos y adaptados a celular para pequeños
            negocios y emprendimientos.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #26292e",
            paddingTop: "24px",
            color: "#969aa3",
            fontSize: 22,
          }}
        >
          <span>WhatsApp · {SITE.whatsappDisplay}</span>
          <span>{SITE.location}</span>
        </div>
      </div>
    ),
    size,
  );
}
