"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";

function CameraFeed({
  label,
  alert,
  tag,
  tagColor,
}: {
  label: string;
  alert?: boolean;
  tag?: string;
  tagColor?: string;
}) {
  return (
    <div
      className={`relative rounded-lg overflow-hidden border ${
        alert ? "border-[#EF4444]" : "border-[#374151]"
      } bg-[#0D1117]`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1F2937] to-[#0D1117]" />
      <div className="scan-line" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,#38BDF8,#38BDF8 1px,transparent 1px,transparent 30px),repeating-linear-gradient(90deg,#38BDF8,#38BDF8 1px,transparent 1px,transparent 30px)",
        }}
      />

      {/* Detection box */}
      {tag && (
        <div
          className="absolute border-2 rounded"
          style={{
            top: "25%",
            left: "30%",
            width: "35%",
            height: "45%",
            borderColor: tagColor || "#38BDF8",
            boxShadow: `0 0 8px ${tagColor || "#38BDF8"}60`,
          }}
        >
          <span
            className="absolute -top-5 left-0 text-[9px] font-bold px-1 py-0.5 rounded"
            style={{ background: tagColor || "#38BDF8", color: "#111827" }}
          >
            {tag}
          </span>
        </div>
      )}

      <div className="relative p-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${alert ? "bg-[#EF4444] blink" : "bg-[#10B981]"}`} />
          <span className="text-[9px] text-[#9CA3AF] font-mono">{label}</span>
        </div>
        {alert && (
          <span className="text-[9px] font-bold text-[#EF4444] blink">ALERTA</span>
        )}
      </div>

      <div className="h-24" />

      <div className="relative px-2 pb-2 flex items-center justify-between">
        <span className="text-[8px] text-[#4B5563] font-mono">
          {new Date().toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </span>
        <span className="text-[8px] text-[#4B5563] font-mono">HD</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    let animId: number;
    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56,189,248,${p.opacity})`;
        ctx.fill();
      });
      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56,189,248,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden
      />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(56,189,248,0.12),transparent)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#38BDF8]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — copy */}
        <div>
          <div className="inline-flex items-center gap-2 bg-[#0C2840] border border-[#38BDF8]/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-[#10B981] rounded-full blink" />
            <span className="text-[#38BDF8] text-xs font-semibold tracking-wide">
              IA activa · Detección en tiempo real
            </span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
            Seguridad que{" "}
            <span className="gradient-text glow-blue-text">piensa</span>{" "}
            por ti
          </h1>

          <p className="text-[#9CA3AF] text-lg leading-relaxed mb-8 max-w-xl">
            Vigix.AI detecta personas, vehículos y movimiento sospechoso al instante.
            Recibe alertas en tu iPhone <strong className="text-white">antes de que sea tarde</strong>.
            Sin grabadoras. Sin revisar horas de video.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#demo"
              className="group flex items-center gap-2 bg-[#38BDF8] text-[#111827] font-bold px-7 py-4 rounded-full hover:bg-[#7DD3FC] transition-all duration-200 glow-blue hover:scale-105"
            >
              Solicitar demo gratis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#how"
              className="flex items-center gap-2 bg-[#1F2937] border border-[#374151] text-white font-semibold px-7 py-4 rounded-full hover:border-[#38BDF8]/50 hover:bg-[#243141] transition-all duration-200"
            >
              <Play className="w-4 h-4 text-[#38BDF8]" />
              Ver cómo funciona
            </a>
          </div>

          <div className="flex items-center gap-6 mt-10">
            {[
              { value: "< 2s", label: "Tiempo de alerta" },
              { value: "99.2%", label: "Precisión IA" },
              { value: "24/7", label: "Monitoreo activo" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl font-black text-[#38BDF8]">{value}</div>
                <div className="text-xs text-[#6B7280]">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — mock camera grid */}
        <div className="relative">
          <div className="float-animation">
            <div className="relative bg-[#1F2937] border border-[#374151] rounded-2xl p-4 glow-blue">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-[#EF4444] rounded-full" />
                  <div className="w-2.5 h-2.5 bg-[#FACC15] rounded-full" />
                  <div className="w-2.5 h-2.5 bg-[#10B981] rounded-full" />
                </div>
                <span className="text-[10px] text-[#6B7280] font-mono">vigix.ai — panel de cámaras</span>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full blink" />
                  <span className="text-[9px] text-[#10B981]">EN VIVO</span>
                </div>
              </div>

              {/* Camera grid 2x2 */}
              <div className="grid grid-cols-2 gap-2">
                <CameraFeed label="CAM-01 · Entrada" tag="PERSONA" tagColor="#38BDF8" alert />
                <CameraFeed label="CAM-02 · Estacionamiento" tag="VEHÍCULO" tagColor="#F59E0B" />
                <CameraFeed label="CAM-03 · Bodega" />
                <CameraFeed label="CAM-04 · Caja" tag="PERSONA" tagColor="#38BDF8" />
              </div>

              {/* Alert banner */}
              <div className="mt-3 bg-[#450A0A] border border-[#EF4444]/40 rounded-lg px-3 py-2 flex items-center gap-3">
                <div className="relative w-3 h-3 flex-shrink-0">
                  <span className="absolute inset-0 bg-[#EF4444] rounded-full pulse-ring" />
                  <span className="absolute inset-0 bg-[#EF4444] rounded-full" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#EF4444]">Alerta crítica · CAM-01 Entrada</p>
                  <p className="text-[9px] text-[#9CA3AF]">Persona detectada fuera de horario · hace 3s</p>
                </div>
                <span className="ml-auto text-[9px] bg-[#EF4444] text-white px-2 py-0.5 rounded-full font-bold">
                  VER
                </span>
              </div>
            </div>
          </div>

          {/* Phone notification */}
          <div className="absolute -bottom-4 -right-4 bg-[#1F2937] border border-[#374151] rounded-2xl p-3 w-52 shadow-2xl">
            <div className="flex items-start gap-2">
              <div className="w-8 h-8 bg-[#38BDF8]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-sm">🔔</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-white">Vigix.AI</p>
                <p className="text-[9px] text-[#9CA3AF] leading-tight">
                  Persona en Entrada principal. Toca para ver el clip.
                </p>
                <p className="text-[8px] text-[#6B7280] mt-1">hace 3 segundos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-[#6B7280]">scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-[#38BDF8] to-transparent" />
      </div>
    </section>
  );
}
