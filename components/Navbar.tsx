"use client";
import { useState, useEffect } from "react";
import { Shield } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111827]/95 backdrop-blur-md border-b border-[#374151]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Shield className="w-7 h-7 text-[#38BDF8]" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#10B981] rounded-full blink" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Vigix<span className="text-[#38BDF8]">.AI</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#9CA3AF]">
          <a href="#features" className="hover:text-white transition-colors">Funciones</a>
          <a href="#servicio" className="hover:text-white transition-colors">Información del servicio</a>
          <a href="#ofrecemos" className="hover:text-white transition-colors">Qué ofrecemos</a>
          <a href="#contacto" className="hover:text-white transition-colors">Contáctanos</a>
        </div>

        <a
          href="#contacto"
          className="bg-[#38BDF8] text-[#111827] font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-[#7DD3FC] transition-all duration-200 hover:shadow-lg hover:shadow-[#38BDF8]/30"
        >
          Solicitar demo
        </a>
      </div>
    </nav>
  );
}
