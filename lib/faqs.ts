/**
 * Preguntas frecuentes — compartidas entre el componente CTA (UI)
 * y el JSON-LD de la página (SEO: rich results de Google).
 */
export const faqs = [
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
] as const;
