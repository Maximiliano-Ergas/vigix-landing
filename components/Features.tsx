"use client";
import { Eye, Zap, Smartphone, ShieldCheck, Video, Bell } from "lucide-react";
import Reveal, { RevealStagger, RevealItem } from "./Reveal";

// Paleta restringida y on-brand: cian de marca + colores semánticos
// (amarillo = velocidad, verde = en vivo, rojo = alerta). Sin morados sueltos.
const features = [
  {
    icon: Eye,
    color: "#38BDF8",
    bg: "#0C2840",
    title: "Detección IA en tiempo real",
    desc: "Identifica personas, vehículos, animales y movimiento sospechoso en milisegundos. Dibuja recuadros de detección sobre el video en vivo.",
  },
  {
    icon: Zap,
    color: "#FACC15",
    bg: "#2D2200",
    title: "Alertas en menos de 2 segundos",
    desc: "Desde que la IA detecta el evento hasta que recibe la notificación en su iPhone pasan menos de 2 segundos. Cada segundo cuenta.",
  },
  {
    icon: Video,
    color: "#10B981",
    bg: "#064E3B",
    title: "Video en vivo desde el celular",
    desc: "Vea todas sus cámaras en tiempo real desde la app. Video HD con WebRTC, sin retardo, desde cualquier red.",
  },
  {
    icon: Bell,
    color: "#EF4444",
    bg: "#450A0A",
    title: "Clips automáticos de eventos",
    desc: "Cada alerta guarda un clip de 15 segundos con el evento. Revíselo cuando quiera, compártalo con quién necesite.",
  },
  {
    icon: Smartphone,
    color: "#38BDF8",
    bg: "#0C2840",
    title: "App nativa para iPhone",
    desc: "Control total desde su bolsillo. Dashboard, cámaras, eventos e instrucciones personalizadas por cámara, todo en un lugar.",
  },
  {
    icon: ShieldCheck,
    color: "#38BDF8",
    bg: "#0C2840",
    title: "Instrucciones personalizadas por cámara",
    desc: "Defina en lenguaje natural qué debe vigilar cada cámara. Vigix.AI aprende sus reglas y actúa según ellas.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(56,189,248,0.04),transparent)]" />
      <div className="max-w-6xl mx-auto relative">
        <Reveal className="text-center mb-16">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">
            Funciones
          </span>
          <h2 className="text-4xl lg:text-5xl font-black mt-3 mb-4">
            Todo lo que necesita,{" "}
            <span className="gradient-text">nada que no necesita</span>
          </h2>
          <p className="text-ink-soft text-lg max-w-xl mx-auto">
            Sin grabadoras complicadas, sin revisar horas de video. Solo alertas precisas cuando algo pasa.
          </p>
        </Reveal>

        <RevealStagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, color, bg, title, desc }) => (
            <RevealItem key={title} className="h-full">
              <div className="group h-full bg-surface border border-line rounded-2xl p-6 hover:border-brand/40 hover:bg-surface-2 transition-all duration-300 hover:-translate-y-1">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: bg }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-ink-soft text-sm leading-relaxed">{desc}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
