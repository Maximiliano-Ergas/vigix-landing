import { ImageResponse } from "next/og";

export const alt =
  "Vigix.AI — Seguridad inteligente para tu negocio. Detección con IA, alertas al instante.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen que aparece al compartir el link por WhatsApp, redes o iMessage.
// Se genera en el build — misma paleta y gradiente de marca que la landing.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#111827",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(56,189,248,0.25), transparent)",
          position: "relative",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="88" height="88" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, color: "#F9FAFB" }}>
            Vigix
            <span style={{ color: "#38BDF8" }}>.AI</span>
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            display: "flex",
            fontSize: 42,
            fontWeight: 700,
            color: "#F9FAFB",
            marginTop: 48,
          }}
        >
          Seguridad que piensa por ti
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#9CA3AF",
            marginTop: 18,
            textAlign: "center",
          }}
        >
          Detección con IA · Alertas en tu iPhone · Para PyMEs en Chile
        </div>

        {/* Badge inferior */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: 56,
            padding: "14px 32px",
            borderRadius: 999,
            border: "1px solid rgba(56,189,248,0.4)",
            background: "rgba(12,40,64,0.8)",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#10B981",
            }}
          />
          <div style={{ display: "flex", fontSize: 22, color: "#38BDF8", fontWeight: 600 }}>
            IA activa · Detección en tiempo real
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
