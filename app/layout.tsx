import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#111827",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Vigix.AI — Seguridad inteligente para tu negocio",
  description: site.description,
  keywords: [
    "seguridad con IA",
    "cámaras inteligentes",
    "videovigilancia",
    "detección de personas",
    "alertas en tiempo real",
    "PyMEs Chile",
  ],
  openGraph: {
    title: "Vigix.AI — Seguridad inteligente para tu negocio",
    description:
      "Detecta personas, vehículos y movimiento sospechoso al instante. Recibe alertas en tu iPhone antes de que sea tarde.",
    type: "website",
    locale: "es_CL",
    siteName: site.name,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Vigix.AI — Seguridad inteligente para tu negocio",
    description:
      "Detecta personas, vehículos y movimiento sospechoso al instante. Alertas en tu iPhone en menos de 2 segundos.",
  },
  alternates: { canonical: site.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#111827] text-[#F9FAFB]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
