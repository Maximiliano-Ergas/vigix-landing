"use client";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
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
  }, [target, duration, start]);
  return count;
}

const stats = [
  { value: 99, suffix: ".2%", label: "Precisión de detección IA", sub: "Validado en condiciones reales" },
  { value: 2, suffix: "s", label: "Tiempo máximo de alerta", sub: "Desde el evento hasta tu iPhone" },
  { value: 24, suffix: "/7", label: "Monitoreo continuo", sub: "Sin interrupciones, sin mantenimiento" },
  { value: 87, suffix: "%", label: "Reducción de falsas alarmas", sub: "Versus sistemas tradicionales" },
];

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
        <div className="text-center mb-16">
          <span className="text-[#38BDF8] text-sm font-semibold tracking-widest uppercase">
            Resultados
          </span>
          <h2 className="text-4xl lg:text-5xl font-black mt-3 mb-4">
            Números que{" "}
            <span className="gradient-text">importan</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ value, suffix, label, sub }, i) => {
            const count = useCountUp(value, 2000, visible); // eslint-disable-line react-hooks/rules-of-hooks
            return (
              <div
                key={label}
                className="bg-[#1F2937] border border-[#374151] rounded-2xl p-8 text-center hover:border-[#38BDF8]/40 transition-all duration-300 group hover:-translate-y-1"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-5xl font-black text-[#38BDF8] mb-2 group-hover:glow-blue-text">
                  {count}{suffix}
                </div>
                <div className="text-white font-semibold mb-1">{label}</div>
                <div className="text-[#6B7280] text-xs">{sub}</div>
              </div>
            );
          })}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
          {[
            "🔒 Datos cifrados TLS",
            "☁️ Cloud Run Google",
            "🇨🇱 Hecho en Chile",
            "📱 App nativa iOS",
          ].map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2 text-sm text-[#9CA3AF] bg-[#1F2937] border border-[#374151] px-4 py-2 rounded-full"
            >
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
