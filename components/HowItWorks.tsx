"use client";
import { Wifi, Settings2, BellRing } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Wifi,
    color: "#38BDF8",
    title: "Conecta tus cámaras",
    desc: "Funciona con la mayoría de cámaras IP del mercado. Nuestro equipo hace la configuración inicial en menos de una hora en tu local.",
  },
  {
    number: "02",
    icon: Settings2,
    color: "#A78BFA",
    title: "Define tus reglas",
    desc: "En lenguaje natural: \"Avísame si hay alguien en la bodega después de las 20:00\" o \"Alerta si un vehículo para más de 5 minutos\". Vigix.AI entiende.",
  },
  {
    number: "03",
    icon: BellRing,
    color: "#10B981",
    title: "Recibe alertas precisas",
    desc: "Solo te avisamos cuando algo realmente importa. Sin falsos positivos de sombras o gatos. Con clip del evento incluido.",
  },
];

export default function HowItWorks() {
  return (
    <section id="servicio" className="py-28 px-6 bg-[#0D1117] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#38BDF8] text-sm font-semibold tracking-widest uppercase">
            Cómo funciona
          </span>
          <h2 className="text-4xl lg:text-5xl font-black mt-3 mb-4">
            En marcha en{" "}
            <span className="gradient-text">menos de un día</span>
          </h2>
          <p className="text-[#9CA3AF] text-lg max-w-xl mx-auto">
            Sin instalar servidores. Sin aprender software complicado.
            Nosotros lo configuramos todo.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-[#38BDF8]/20 via-[#A78BFA]/40 to-[#10B981]/20" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map(({ number, icon: Icon, color, title, desc }) => (
              <div key={number} className="relative text-center lg:text-left">
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-5">
                  <div className="flex-shrink-0 relative">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                    >
                      <Icon className="w-8 h-8" style={{ color }} />
                    </div>
                    <span
                      className="absolute -top-2 -right-2 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: color, color: "#111827" }}
                    >
                      {number.slice(1)}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-bold mb-1" style={{ color }}>
                      PASO {number}
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
                    <p className="text-[#9CA3AF] text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Terminal-style demo */}
        <div className="mt-20 bg-[#1F2937] border border-[#374151] rounded-2xl overflow-hidden max-w-2xl mx-auto">
          <div className="bg-[#111827] px-4 py-2.5 flex items-center gap-2 border-b border-[#374151]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 bg-[#EF4444] rounded-full" />
              <div className="w-3 h-3 bg-[#FACC15] rounded-full" />
              <div className="w-3 h-3 bg-[#10B981] rounded-full" />
            </div>
            <span className="text-[#6B7280] text-xs font-mono ml-2">vigix-ai — motor de reglas</span>
          </div>
          <div className="p-6 font-mono text-sm space-y-3">
            <div>
              <span className="text-[#6B7280]">$ </span>
              <span className="text-[#38BDF8]">vigix</span>
              <span className="text-white"> add-rule --camera "Bodega"</span>
            </div>
            <div className="text-[#9CA3AF]">
              <span className="text-[#FACC15]">›</span> Regla:{" "}
              <span className="text-white">"Alerta si hay personas después de las 20:00"</span>
            </div>
            <div className="text-[#9CA3AF]">
              <span className="text-[#10B981]">✓</span> Regla guardada · activa desde ahora
            </div>
            <div className="mt-4 pt-4 border-t border-[#374151]">
              <span className="text-[#6B7280]">20:43:12 </span>
              <span className="text-[#EF4444] font-bold">ALERTA </span>
              <span className="text-white">Persona detectada · Bodega · CAM-03</span>
            </div>
            <div className="text-[#9CA3AF]">
              <span className="text-[#38BDF8]">→</span> Notificación enviada · clip guardado
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-4 bg-[#38BDF8] blink" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
