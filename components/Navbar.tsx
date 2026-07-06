"use client";
import { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";

const links = [
  { href: "#features", label: "Funciones" },
  { href: "#ofrecemos", label: "Resultados" },
  { href: "#planes", label: "Planes" },
  { href: "#contacto", label: "Dudas" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquear scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-bg/95 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2" aria-label="Vigix.AI inicio">
          <div className="relative">
            <Shield className="w-7 h-7 text-brand" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-success rounded-full blink" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Vigix<span className="text-brand">.AI</span>
          </span>
        </a>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-8 text-sm text-ink-soft">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contacto"
          className="hidden md:inline-flex bg-brand text-bg font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-brand-light transition-all duration-200 hover:shadow-lg hover:shadow-brand/30"
        >
          Solicitar demo
        </a>

        {/* Botón hamburguesa móvil */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-ink p-1 -mr-1"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Panel del menú móvil */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          open ? "max-h-96 border-b border-line" : "max-h-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-1 bg-bg/95 backdrop-blur-md">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-ink-soft hover:text-white py-3 border-b border-line/50 last:border-0 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="mt-3 text-center bg-brand text-bg font-semibold px-5 py-3 rounded-full hover:bg-brand-light transition-colors"
          >
            Solicitar demo
          </a>
        </div>
      </div>
    </nav>
  );
}
