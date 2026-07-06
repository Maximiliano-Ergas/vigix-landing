/**
 * Configuración central del sitio — ÚNICA fuente de verdad para
 * datos de contacto, URLs y textos de marca. Cambiar aquí y se
 * actualiza en toda la landing.
 */
export const site = {
  name: "Vigix.AI",
  // ⚠️ Cambiar cuando se conecte el dominio propio
  url: "https://vigix-landing-1.vercel.app",
  description:
    "Cámaras de seguridad con inteligencia artificial. Detección en tiempo real, alertas instantáneas y video en vivo desde tu celular. Para PyMEs en Chile.",

  // 👇 REEMPLAZAR con el número real de WhatsApp (formato internacional, sin + ni espacios)
  whatsappNumber: "56912345678",
  whatsappMessage:
    "Hola, tengo dudas sobre Vigix.AI y me gustaría más información.",

  // Correo público de contacto (mostrado en la página)
  contactEmail: "hola@vigix.ai",

  // Correo que RECIBE los leads del formulario (puede ser distinto al público).
  // El formulario usa FormSubmit: el primer envío manda un correo de activación
  // a esta casilla — hay que hacer clic en "Activate" una vez para que funcione.
  leadsEmail: "jergash@inersa.cl",
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`;
