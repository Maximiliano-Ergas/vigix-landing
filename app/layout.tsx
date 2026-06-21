import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vigix.AI — Seguridad inteligente para tu negocio",
  description:
    "Cámaras de seguridad con inteligencia artificial. Detección en tiempo real, alertas instantáneas y video en vivo desde tu celular. Para PyMEs en Chile.",
  openGraph: {
    title: "Vigix.AI — Seguridad inteligente para tu negocio",
    description:
      "Detecta personas, vehículos y movimiento sospechoso al instante. Recibe alertas en tu iPhone antes de que sea tarde.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#111827] text-[#F9FAFB]">{children}</body>
    </html>
  );
}
