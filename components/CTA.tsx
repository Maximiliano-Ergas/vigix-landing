"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle, MessageCircle, Mail, ChevronDown, Loader2, AlertTriangle } from "lucide-react";
import Reveal from "./Reveal";
import { site, whatsappUrl } from "@/lib/site";
import { faqs } from "@/lib/faqs";

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      className="w-full text-left bg-surface border border-line rounded-2xl px-6 py-5 hover:border-brand/40 transition-all duration-200"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-white font-semibold text-sm sm:text-base">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-brand flex-shrink-0 transition-transform duration-300 ${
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
          <p className="text-ink-soft text-sm leading-relaxed">{a}</p>
        </div>
      </div>
    </button>
  );
}

type FormState = "idle" | "sending" | "sent" | "error";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || state === "sending") return;
    // Sin casilla de leads configurada, el formulario no envía nada
    // (solo muestra confirmación). Ver lib/site.ts → leadsEmail.
    if (!site.leadsEmail) {
      setState("sent");
      return;
    }
    setState("sending");
    try {
      // FormSubmit: entrega el lead por correo sin backend propio.
      // Requiere activación única: el primer envío manda un correo de
      // confirmación a la casilla de leads (ver lib/site.ts).
      const res = await fetch(`https://formsubmit.co/ajax/${site.leadsEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "Nuevo lead desde la landing de Vigix.AI",
          _template: "table",
          _captcha: "false",
          correo: email,
          origen: "Formulario landing — sección contacto",
        }),
      });
      if (!res.ok) throw new Error(`FormSubmit respondió ${res.status}`);
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contacto" className="py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-bg-deep" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_30%,rgba(56,189,248,0.08),transparent)]" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,#38BDF8,#38BDF8 1px,transparent 1px,transparent 60px),repeating-linear-gradient(90deg,#38BDF8,#38BDF8 1px,transparent 1px,transparent 60px)",
        }}
      />

      <Reveal as="div" className="relative max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-brand-tint border border-brand/30 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 bg-success rounded-full blink" />
          <span className="text-brand text-xs font-semibold">¿Tienes dudas? Hablemos</span>
        </div>

        <h2 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
          Pruébalo con{" "}
          <span className="gradient-text">tus propias cámaras</span>
        </h2>

        <p className="text-ink-soft text-lg mb-8 max-w-xl mx-auto leading-relaxed">
          Sin compromiso. Sin tarjeta de crédito. Te mostramos Vigix.AI funcionando
          en tu negocio en una videollamada de 20 minutos.
        </p>

        {/* WhatsApp + Email quick contact */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 bg-[#25D366] text-[#0B141A] font-bold px-7 py-4 rounded-full hover:bg-[#2EE578] transition-all duration-200 hover:scale-105 w-full sm:w-auto"
          >
            <MessageCircle className="w-5 h-5" />
            Escríbenos por WhatsApp
          </a>
          {site.contactEmail && (
            <a
              href={`mailto:${site.contactEmail}?subject=Consulta%20sobre%20Vigix.AI`}
              className="group flex items-center justify-center gap-2 bg-surface border border-line text-white font-semibold px-7 py-4 rounded-full hover:border-brand/50 hover:bg-surface-2 transition-all duration-200 w-full sm:w-auto"
            >
              <Mail className="w-5 h-5 text-brand" />
              Escríbenos un correo
            </a>
          )}
        </div>

        {/* Lead form */}
        <p className="text-ink-muted text-sm mb-3">o déjanos tu correo y te contactamos:</p>
        {state === "sent" ? (
          <div className="flex items-center justify-center gap-3 bg-[#064E3B] border border-success/40 rounded-2xl px-8 py-6 max-w-md mx-auto">
            <CheckCircle className="w-6 h-6 text-success" />
            <div className="text-left">
              <p className="text-white font-bold">¡Listo! Te contactamos en breve.</p>
              <p className="text-ink-soft text-sm">Revisamos tu correo y agendamos la demo.</p>
            </div>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={state === "sending"}
                className="flex-1 bg-surface border border-line text-white placeholder-ink-muted rounded-full px-5 py-4 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/30 transition-all disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={state === "sending"}
                className="group flex items-center justify-center gap-2 bg-brand text-bg font-bold px-7 py-4 rounded-full hover:bg-brand-light transition-all duration-200 hover:scale-105 glow-blue whitespace-nowrap disabled:opacity-70 disabled:hover:scale-100"
              >
                {state === "sending" ? (
                  <>
                    Enviando…
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Quiero mi demo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
            {state === "error" && (
              <p className="flex items-center justify-center gap-1.5 text-warning text-sm mt-3">
                <AlertTriangle className="w-4 h-4" />
                No pudimos enviar tu correo. Escríbenos directo por{" "}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                  WhatsApp
                </a>
                .
              </p>
            )}
          </>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-ink-muted">
          {["Sin contrato de permanencia", "Instalación incluida", "Soporte en español"].map((item) => (
            <div key={item} className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-success" />
              {item}
            </div>
          ))}
        </div>
      </Reveal>

      {/* FAQ */}
      <div id="faq" className="relative max-w-3xl mx-auto mt-24">
        <Reveal className="text-center mb-10">
          <span className="text-brand text-sm font-semibold tracking-widest uppercase">
            Preguntas frecuentes
          </span>
          <h3 className="text-3xl lg:text-4xl font-black mt-3">
            Resolvemos tus{" "}
            <span className="gradient-text">dudas</span>
          </h3>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>

        <p className="text-center text-ink-muted text-sm mt-10">
          ¿Tienes otra pregunta?{" "}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand font-semibold hover:underline"
          >
            Escríbenos por WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  );
}
