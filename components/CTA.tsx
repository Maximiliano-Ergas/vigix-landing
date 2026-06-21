"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle, MessageCircle, Mail, ChevronDown } from "lucide-react";

// 👇 REEMPLAZAR con el número real de WhatsApp (formato internacional, sin + ni espacios)
const WHATSAPP_NUMBER = "56912345678";
const CONTACT_EMAIL = "hola@vigix.ai";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola, tengo dudas sobre Vigix.AI y me gustaría más información."
);

const faqs = [
  {
    q: "¿Necesito cambiar mis cámaras actuales?",
    a: "No. Vigix.AI se conecta a la mayoría de las cámaras IP que ya tienes instaladas. Nosotros hacemos la integración, sin que tengas que comprar equipos nuevos.",
  },
  {
    q: "¿Cómo recibo las alertas?",
    a: "Directo en tu celular, con una notificación al instante y un clip de 15 segundos del evento. Puedes revisarlo cuando quieras desde la app.",
  },
  {
    q: "¿Cuánto demora la instalación?",
    a: "En menos de un día. Nuestro equipo hace toda la configuración inicial en tu local; tú solo defines qué quieres vigilar.",
  },
  {
    q: "¿Mis datos y videos están seguros?",
    a: "Sí. Todo viaja cifrado (TLS) y está alojado en la infraestructura de Google Cloud. Solo tú y quienes autorices pueden ver tus cámaras.",
  },
  {
    q: "¿Hay contrato de permanencia?",
    a: "No. No tienes amarres ni permanencia mínima. Si en algún momento no te sirve, lo cancelas.",
  },
  {
    q: "¿Funciona en cualquier negocio?",
    a: "Está pensado para PyMEs: locales, bodegas, oficinas, estacionamientos. Si tienes cámaras IP y conexión a internet, funciona.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((v) => !v)}
      className="w-full text-left bg-[#1F2937] border border-[#374151] rounded-2xl px-6 py-5 hover:border-[#38BDF8]/40 transition-all duration-200"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-white font-semibold text-sm sm:text-base">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-[#38BDF8] flex-shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </div>
      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr] mt-3" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-[#9CA3AF] text-sm leading-relaxed">{a}</p>
        </div>
      </div>
    </button>
  );
}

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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_30%,rgba(56,189,248,0.08),transparent)]" />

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
          <span className="text-[#38BDF8] text-xs font-semibold">¿Tienes dudas? Hablemos</span>
        </div>

        <h2 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
          Pruébalo con{" "}
          <span className="gradient-text">tus propias cámaras</span>
        </h2>

        <p className="text-[#9CA3AF] text-lg mb-8 max-w-xl mx-auto leading-relaxed">
          Sin compromiso. Sin tarjeta de crédito. Te mostramos Vigix.AI funcionando
          en tu negocio en una videollamada de 20 minutos.
        </p>

        {/* WhatsApp + Email quick contact */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 bg-[#25D366] text-[#0B141A] font-bold px-7 py-4 rounded-full hover:bg-[#2EE578] transition-all duration-200 hover:scale-105 w-full sm:w-auto"
          >
            <MessageCircle className="w-5 h-5" />
            Escríbenos por WhatsApp
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Consulta%20sobre%20Vigix.AI`}
            className="group flex items-center justify-center gap-2 bg-[#1F2937] border border-[#374151] text-white font-semibold px-7 py-4 rounded-full hover:border-[#38BDF8]/50 hover:bg-[#243141] transition-all duration-200 w-full sm:w-auto"
          >
            <Mail className="w-5 h-5 text-[#38BDF8]" />
            Escríbenos un correo
          </a>
        </div>

        {/* Demo email form */}
        <p className="text-[#6B7280] text-sm mb-3">o déjanos tu correo y te contactamos:</p>
        {sent ? (
          <div className="flex items-center justify-center gap-3 bg-[#064E3B] border border-[#10B981]/40 rounded-2xl px-8 py-6 max-w-md mx-auto">
            <CheckCircle className="w-6 h-6 text-[#10B981]" />
            <div className="text-left">
              <p className="text-white font-bold">¡Listo! Te contactamos en breve.</p>
              <p className="text-[#9CA3AF] text-sm">Revisamos tu correo y agendamos la demo.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="tu@email.com"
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

      {/* FAQ */}
      <div id="faq" className="relative max-w-3xl mx-auto mt-24">
        <div className="text-center mb-10">
          <span className="text-[#38BDF8] text-sm font-semibold tracking-widest uppercase">
            Preguntas frecuentes
          </span>
          <h3 className="text-3xl lg:text-4xl font-black mt-3">
            Resolvemos tus{" "}
            <span className="gradient-text">dudas</span>
          </h3>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>

        <p className="text-center text-[#6B7280] text-sm mt-10">
          ¿Tienes otra pregunta?{" "}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#38BDF8] font-semibold hover:underline"
          >
            Escríbenos por WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  );
}
