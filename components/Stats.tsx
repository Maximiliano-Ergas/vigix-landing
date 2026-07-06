"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Lock, Cloud, Smartphone } from "lucide-react";
import Reveal, { RevealStagger, RevealItem } from "./Reveal";
import ChileFlag from "./ChileFlag";

function useCountUp(target: number, duration = 2000, start = false, instant = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start || instant) return;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [target, duration, start, instant]);
  // Con reduced-motion no animamos: mostramos el valor final de inmediato.
  return instant ? (start ? target : 0) : count;
}

const stats = [
  { value: 99, suffix: ".2%", label: "Precisión de detección IA", sub: "Validado en condiciones reales" },
  { value: 2, suffix: "s", label: "Tiempo máximo de alerta", sub: "Desde el evento hasta tu iPhone" },
  { value: 24, suffix: "/7", label: "Monitoreo continuo", sub: "Sin interrupciones, sin mantenimiento" },
  { value: 87, suffix: "%", label: "Reducción de falsas alarmas", sub: "Versus sistemas tradicionales" },
];

const badges = [
  { icon: Lock, label: "Datos cifrados TLS" },
  { icon: Cloud, label: "Google Cloud Run" },
  { icon: ChileFlag, label: "Hecho en Chile", isFlag: true },
  { icon: Smartphone, label: "App nativa iOS" },
];

function StatCard({
  value, suffix, label, sub, visible, reduce,
}: {
  value: number; suffix: string; label: string; sub: string; visible: boolean; reduce: boolean;
}) {
  const count = useCountUp(value, 2000, visible, reduce);
  return (
    <RevealItem className="h-full">
      <div className="h-full bg-surface border border-line rounded-2xl p-8 text-center hover:border-brand/40 transition-all duration-300 group hover:-translate-y-1">
        <div className="text-5xl font-black text-brand mb-2 group-hover:glow-blue-text tabular-nums">
          {count}{suffix}
        </div>
        <div className="text-ink font-semibold mb-1">{label}</div>
        <div className="text-ink-muted text-xs">{sub}</div>
      </div>
    </RevealItem>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="ofrecemos" className="py-28 px-6 relative" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(56,189,248,0.05),transparent)]" />

      <div className="max-w-6xl mx-auto relative">
        <Reveal className="text-center mb-16">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">
            Resultados
          </span>
          <h2 className="text-4xl lg:text-5xl font-black mt-3 mb-4">
            Números que{" "}
            <span className="gradient-text">importan</span>
          </h2>
        </Reveal>

        <RevealStagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} visible={visible} reduce={reduce} />
          ))}
        </RevealStagger>

        {/* Sellos de confianza — iconos consistentes, sin emojis */}
        <Reveal delay={0.1} className="mt-16 flex flex-wrap items-center justify-center gap-4">
          {badges.map(({ icon: Icon, label, isFlag }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-sm text-ink-soft bg-surface border border-line px-4 py-2 rounded-full hover:border-brand/40 transition-colors"
            >
              {isFlag ? (
                <ChileFlag size={18} />
              ) : (
                <Icon className="w-4 h-4 text-brand" />
              )}
              {label}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
