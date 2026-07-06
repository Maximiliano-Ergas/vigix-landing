"use client";
import { Wifi, Settings2, BellRing } from "lucide-react";
import Reveal, { RevealStagger, RevealItem } from "./Reveal";

// Progresión de color on-brand: cian → cian claro → verde (sin morados)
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
    color: "#7DD3FC",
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
    <section id="servicio" className="py-28 px-6 bg-bg-deep relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-16">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">
            Cómo funciona
          </span>
          <h2 className="text-4xl lg:text-5xl font-black mt-3 mb-4">
            En marcha en{" "}
            <span className="gradient-text">menos de un día</span>
          </h2>
          <p className="text-ink-soft text-lg max-w-xl mx-auto">
            Sin instalar servidores. Sin aprender software complicado.
            Nosotros lo configuramos todo.
          </p>
        </Reveal>

        <div className="relative">
          {/* Connector line — gradiente de marca */}
          <div className="hidden lg:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-brand/20 via-brand-light/40 to-success/20" />

          <RevealStagger className="grid lg:grid-cols-3 gap-8 lg:gap-12" stagger={0.12}>
            {steps.map(({ number, icon: Icon, color, title, desc }) => (
              <RevealItem key={number}>
                <div className="relative text-center lg:text-left">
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
                      <p className="text-ink-soft text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>

        {/* Terminal-style demo */}
        <Reveal delay={0.1} className="mt-20">
          <div className="bg-surface border border-line rounded-2xl overflow-hidden max-w-2xl mx-auto">
            <div className="bg-bg px-4 py-2.5 flex items-center gap-2 border-b border-line">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 bg-danger rounded-full" />
                <div className="w-3 h-3 bg-warning rounded-full" />
                <div className="w-3 h-3 bg-success rounded-full" />
              </div>
              <span className="text-ink-muted text-xs font-mono ml-2">vigix-ai — motor de reglas</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-3">
              <div>
                <span className="text-ink-muted">$ </span>
                <span className="text-brand">vigix</span>
                <span className="text-white"> add-rule --camera &quot;Bodega&quot;</span>
              </div>
              <div className="text-ink-soft">
                <span className="text-warning">›</span> Regla:{" "}
                <span className="text-white">&quot;Alerta si hay personas después de las 20:00&quot;</span>
              </div>
              <div className="text-ink-soft">
                <span className="text-success">✓</span> Regla guardada · activa desde ahora
              </div>
              <div className="mt-4 pt-4 border-t border-line">
                <span className="text-ink-muted">20:43:12 </span>
                <span className="text-danger font-bold">ALERTA </span>
                <span className="text-white">Persona detectada · Bodega · CAM-03</span>
              </div>
              <div className="text-ink-soft">
                <span className="text-brand">→</span> Notificación enviada · clip guardado
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-4 bg-brand blink" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
