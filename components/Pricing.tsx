"use client";
import { Check, Store, Building2, Network, ArrowRight } from "lucide-react";
import Reveal, { RevealStagger, RevealItem } from "./Reveal";

const plans = [
  {
    icon: Store,
    name: "Local",
    forWho: "Para un punto: tienda, bodega u oficina",
    points: [
      "Hasta 4 cámaras",
      "Detección IA en tiempo real",
      "Alertas y clips en tu iPhone",
      "Configuración incluida",
    ],
    featured: false,
  },
  {
    icon: Building2,
    name: "Negocio",
    forWho: "Para PyMEs con más cobertura",
    points: [
      "Hasta 12 cámaras",
      "Reglas personalizadas por cámara",
      "Video en vivo multicámara",
      "Soporte prioritario en español",
    ],
    featured: true,
  },
  {
    icon: Network,
    name: "Multi-local",
    forWho: "Para cadenas y varios locales",
    points: [
      "Cámaras ilimitadas",
      "Gestión centralizada de locales",
      "Usuarios y permisos por sucursal",
      "Acompañamiento dedicado",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="planes" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(56,189,248,0.06),transparent)]" />

      <div className="max-w-6xl mx-auto relative">
        <Reveal className="text-center mb-14">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">
            Planes
          </span>
          <h2 className="text-4xl lg:text-5xl font-black mt-3 mb-4">
            Una solución{" "}
            <span className="gradient-text">a la medida</span>
          </h2>
          <p className="text-ink-soft text-lg max-w-xl mx-auto">
            Cada negocio es distinto. Armamos una propuesta según tus cámaras,
            tu local y lo que necesitas vigilar — sin pagar de más.
          </p>
        </Reveal>

        <RevealStagger className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map(({ icon: Icon, name, forWho, points, featured }) => (
            <RevealItem key={name} className="h-full">
              <div
                className={`relative h-full flex flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                  featured
                    ? "border-gradient-brand glow-blue"
                    : "bg-surface border border-line hover:border-brand/40"
                }`}
              >
                {featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-brand text-bg text-[11px] font-bold tracking-wide px-3 py-1 rounded-full whitespace-nowrap">
                    MÁS ELEGIDO
                  </span>
                )}

                <div className="w-12 h-12 rounded-xl bg-brand-tint border border-brand/30 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-brand" />
                </div>

                <h3 className="text-ink font-bold text-xl">{name}</h3>
                <p className="text-ink-muted text-sm mt-1 mb-5">{forWho}</p>

                {/* Señal de precio SIN publicar valores */}
                <div className="mb-5">
                  <div className="text-2xl font-black text-ink">Cotización a medida</div>
                  <div className="text-ink-muted text-xs mt-1">
                    Precio según tus cámaras y cobertura
                  </div>
                </div>

                <ul className="space-y-2.5 mb-7 flex-1">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className={`group flex items-center justify-center gap-2 font-bold px-6 py-3.5 rounded-full transition-all duration-200 ${
                    featured
                      ? "bg-gradient-brand text-bg hover:scale-105 glow-blue"
                      : "bg-surface-2 border border-line text-ink hover:border-brand/50"
                  }`}
                >
                  Solicitar cotización
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="text-center mt-10">
          <p className="text-ink-muted text-sm">
            Todos los planes incluyen instalación, sin contrato de permanencia y soporte en español.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
