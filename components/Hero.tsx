"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Play, Clock, PlugZap, Smartphone } from "lucide-react";
import PhoneMockup from "./PhoneMockup";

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
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden />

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
              href="#contacto"
              className="group flex items-center gap-2 bg-[#38BDF8] text-[#111827] font-bold px-7 py-4 rounded-full hover:bg-[#7DD3FC] transition-all duration-200 glow-blue hover:scale-105"
            >
              Solicitar demo gratis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#servicio"
              className="flex items-center gap-2 bg-[#1F2937] border border-[#374151] text-white font-semibold px-7 py-4 rounded-full hover:border-[#38BDF8]/50 hover:bg-[#243141] transition-all duration-200"
            >
              <Play className="w-4 h-4 text-[#38BDF8]" />
              Ver cómo funciona
            </a>
          </div>

          <div className="flex flex-wrap items-start gap-x-7 gap-y-5 mt-10">
            {[
              {
                icon: Clock,
                title: "24/7",
                desc: "Monitoreo continuo, sin pausas",
              },
              {
                icon: PlugZap,
                title: "Sin cambiar tus cámaras",
                desc: "Nos conectamos a las que ya tienes",
              },
              {
                icon: Smartphone,
                title: "Siempre contigo",
                desc: "Seguridad desde tu dispositivo",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3 max-w-[180px]">
                <div className="w-9 h-9 rounded-xl bg-[#0C2840] border border-[#38BDF8]/30 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#38BDF8]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-tight">{title}</div>
                  <div className="text-xs text-[#6B7280] leading-snug mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — iPhone with the real app */}
        <div className="relative flex justify-center lg:justify-end">
          <PhoneMockup />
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
