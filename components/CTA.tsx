"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSent(true);
  };

  return (
    <section id="contacto" className="py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0D1117]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(56,189,248,0.08),transparent)]" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,#38BDF8,#38BDF8 1px,transparent 1px,transparent 60px),repeating-linear-gradient(90deg,#38BDF8,#38BDF8 1px,transparent 1px,transparent 60px)",
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#0C2840] border border-[#38BDF8]/30 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 bg-[#10B981] rounded-full blink" />
          <span className="text-[#38BDF8] text-xs font-semibold">Demo disponible esta semana</span>
        </div>

        <h2 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
          Pruébalo con{" "}
          <span className="gradient-text">tus propias cámaras</span>
        </h2>

        <p className="text-[#9CA3AF] text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Sin compromiso. Sin tarjeta de crédito. Le mostramos Vigix.AI funcionando
          en su negocio en una videollamada de 20 minutos.
        </p>

        {sent ? (
          <div className="flex items-center justify-center gap-3 bg-[#064E3B] border border-[#10B981]/40 rounded-2xl px-8 py-6 max-w-md mx-auto">
            <CheckCircle className="w-6 h-6 text-[#10B981]" />
            <div className="text-left">
              <p className="text-white font-bold">¡Listo! Lo contactamos en breve.</p>
              <p className="text-[#9CA3AF] text-sm">Revisamos su correo y agendamos la demo.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="su@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-[#1F2937] border border-[#374151] text-white placeholder-[#6B7280] rounded-full px-5 py-4 text-sm focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/30 transition-all"
            />
            <button
              type="submit"
              className="group flex items-center justify-center gap-2 bg-[#38BDF8] text-[#111827] font-bold px-7 py-4 rounded-full hover:bg-[#7DD3FC] transition-all duration-200 hover:scale-105 glow-blue whitespace-nowrap"
            >
              Quiero mi demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-[#6B7280]">
          {["Sin contrato de permanencia", "Instalación incluida", "Soporte en español"].map((item) => (
            <div key={item} className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
