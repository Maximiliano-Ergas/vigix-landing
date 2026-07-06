import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Evita que el navegador adivine tipos MIME
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Evita que la landing se cargue dentro de iframes de terceros
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // No filtrar la URL completa al navegar a sitios externos
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Desactiva APIs sensibles que la landing no usa
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
