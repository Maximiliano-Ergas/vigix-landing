# Contexto del proyecto — Vigix.AI Landing Page

> Última actualización: 2026-07-05 (auditoría completa + rediseño)

## Cuenta de GitHub
- Usuario autenticado: **Maximiliano-Ergas** (vía `gh` CLI)
- Repo de la app móvil: `Maximiliano-Ergas/Vigix--front` (React Native iOS, ya conectado a backend)
- Repo de la landing: `Maximiliano-Ergas/vigix-landing`

---

## Landing page — estado actual
- **Código local:** `~/Developer/vigix-landing` (clonado también en la MacBook Pro de Max)
- **URL en vivo:** https://vigix-landing-1.vercel.app
- **GitHub:** https://github.com/Maximiliano-Ergas/vigix-landing
- **Dashboard Vercel:** https://vercel.com/maximiliano-ergas-projects/vigix-landing-1
- **Stack:** Next.js 16 + Tailwind CSS 4 + framer-motion
- **Deploy:** manual vía `vercel --prod --yes` (CLI instalado solo en la Mac original)
  - ⚠️ GitHub NO está conectado a Vercel para auto-deploy — configurar en Settings → Git del dashboard

---

## Arquitectura clave (post-auditoría 2026-07-05)
- **`lib/site.ts`** — ÚNICA fuente de verdad de contacto/URLs (WhatsApp, emails, dominio). Editar ahí.
- **`lib/faqs.ts`** — FAQs compartidas entre la UI y el JSON-LD de SEO.
- **`app/globals.css`** — design tokens (`bg-surface`, `text-brand`, `border-line`…) y el
  **gradiente de marca estandarizado** (`--gradient-brand`, clases `gradient-text` /
  `bg-gradient-brand` / `border-gradient-brand`). No usar hex sueltos ni inventar gradientes.
- **`components/Reveal.tsx`** — animaciones de scroll reutilizables (framer-motion),
  respetan `prefers-reduced-motion`.
- **`components/ChileFlag.tsx`** — bandera 🇨🇱 en SVG (el emoji se ve mal en Windows).
- Favicon (`app/icon.svg`), imagen OG y apple-icon generadas en build.
- Secciones: Navbar → Hero → Features (`#features`) → HowItWorks (`#servicio`) →
  Stats (`#ofrecemos`) → **Pricing (`#planes`, cotización sin precios publicados)** →
  CTA+FAQ (`#contacto`) → Footer.

---

## Resuelto en auditoría 2026-07-05
- ✅ Consistencia de colores (tokens) + gradiente estandarizado (feedback del socio)
- ✅ Eliminados morados/índigos off-brand; paleta cian + semánticos
- ✅ Animaciones smooth con framer-motion en todas las secciones
- ✅ Bandera de Chile y sellos de confianza: de emojis → SVG/iconos lucide
- ✅ Sección de planes con "Cotización a medida" (sin precios públicos, pedido del socio)
- ✅ Menú hamburguesa móvil en Navbar
- ✅ **Formulario de leads funcional** vía FormSubmit → envía a `leadsEmail` (lib/site.ts)
- ✅ Favicon de marca + imagen OG (el link ya no se ve feo al compartir) + apple-icon
- ✅ SEO: metadataBase, twitter card, robots.txt, sitemap.xml, JSON-LD (Organization + FAQPage)
- ✅ Vercel Analytics instalado (`@vercel/analytics`, componente en layout)
- ✅ Headers de seguridad (nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy)
- ✅ `prefers-reduced-motion` respetado en todas las animaciones
- ✅ Canvas del Hero nítido en Retina (devicePixelRatio)

---

## Pendientes

### 🔴 Bloqueantes
1. **Número de WhatsApp** — `lib/site.ts` → `whatsappNumber: "56912345678"` sigue siendo falso
2. **Formulario en pausa (decisión de Max 2026-07-05)** — `leadsEmail: ""` en `lib/site.ts`:
   el formulario muestra confirmación pero NO envía a ninguna casilla. Para activarlo,
   poner el correo ahí (el primer envío pide activación única de FormSubmit).
3. **Correo público oculto** — verificado 2026-07-05: `vigix.ai` NO tiene registros MX,
   o sea `hola@vigix.ai` no puede recibir correos. El botón de email y el mail del footer
   están ocultos (`contactEmail: ""`). Crear la casilla real y ponerla en `lib/site.ts`.

### 🟠 Importantes
4. **Métricas en Stats** — 99.2%, <2s, 87% sin respaldo real todavía
5. **Sin prueba social** — testimonios, logos de clientes, "ya protegemos X locales"
6. **Sin política de privacidad** — Ley 19.628 (y nueva 21.719) para producto con video
7. **Dominio propio** — comprado pero no conectado; al conectarlo actualizar `lib/site.ts` → `url`

### 🟡 Menores
8. Conectar GitHub ↔ Vercel para auto-deploy

---

## Alpha III (Carabineros) — investigado 2026-07-05 / ampliado 2026-08-03

**Decisión de Max (ago-2026): Vigix opera como servicio propio, SIN asociarse con
ninguna central existente.** O sea: autorización propia como empresa de seguridad
electrónica con CRA propia. Lo investigado a fondo (fuente primaria: Decreto 209 —
Reglamento de la Ley 21.659, publicado 27-may-2025, texto completo desde BCN):

### Hallazgo clave — el giro correcto existe y NO exige guardias
El **Art. 76 del Decreto 209** define "empresa de seguridad electrónica" como giro
legalmente distinto de la empresa de guardias/vigilantes. Cubre: instalar/mantener
sistemas conectados a CRA, **operar esas centrales**, y disponer los medios para ello.
→ Vigix puede autorizarse como puro software + monitoreo remoto, sin vigilantes
armados, sin vehículos de patrullaje. No aplican los requisitos de vigilantes
(seguro de vida 30 UF, chalecos, etc.).

### Trámite
- **Autoriza:** Subsecretaría de Prevención del Delito. **Fiscaliza:** Carabineros,
  Prefectura de Seguridad Privada OS-10 (esquema dual, Art. 1).
- **Plataforma:** segprivada.minsegpublica.gob.cl con ClaveÚnica. OJO: la plataforma
  tiene plazo legal hasta ~28-nov-2026 para estar 100% operativa; puede que aún haya
  pasos presenciales ante OS-10. Verificar al iniciar.
- **Expediente (Arts. 51 y 77):** solicitud del rep. legal + nómina de personal y plan
  de capacitación + ubicación de instalaciones y equipos + **protocolos de monitoreo,
  comunicación y verificación firmados por el rep. legal Y por un asesor de seguridad
  privada** + certificados sectoriales de los equipos (SEC, etc., Art. 81).
- **Plazos:** informe de Carabineros 15 días → resolución Subsecretaría 20 días →
  subsanar observaciones 5 días (si no, se da por desistida). Piso teórico ~5-6
  semanas; realista **varios meses** armando el expediente.
- **Vigencia:** 4 años; renovar con 30 días hábiles de anticipación.

### Infraestructura — NO hay estándar técnico fijado
Se buscó en las 83 páginas del reglamento: **no existe** exigencia tipo NFPA/UL-827,
ni sala dedicada, ni redundancia eléctrica, ni N° mínimo de operadores. El Art. 49/50
solo pide "medios humanos, materiales y técnicos" evaluados **caso a caso** por la
Subsecretaría. → Una CRA liviana (cloud + software + operador con protocolos escritos)
es defendible, pero la evaluación es discrecional. **Confirmar con la autoridad antes
de invertir.**

### Personal (Arts. 109-112, 85)
Roles: técnico en seguridad privada, **operador de cámaras de televigilancia y alarmas**,
instalador técnico. Cada persona se autoriza **individualmente** ante la Subsecretaría
(mismos plazos, vigencia 4 años) con certificado de título o capacitación + requisitos
del Art. 46 de la ley (sin condenas, etc.). No hay número mínimo fijado.
⚠️ El dato de "acreditación digital de 3 años con QR" que circula en blogs comerciales
**NO aparece en el reglamento** — es marketing, no norma.

### Capital / garantías / seguros
Búsqueda de texto completo: **cero** exigencia de capital mínimo o boleta de garantía
para empresas de seguridad electrónica. El único seguro obligatorio es **seguro de vida
para vigilantes/guardias armados** — no aplicaría a Vigix sin guardias. No se halló
seguro de responsabilidad civil obligatorio (conviene contratarlo igual por negocio).

### La obligación operativa que SÍ cambia el modelo (Art. 79)
Toda activación debe verificarse antes de transmitir a Carabineros, por **al menos dos
canales independientes** en tiempo real (botón de pánico, llamada al usuario, imágenes
del sitio, concurrencia al lugar…). Excepción: basta **un** canal si por sí solo
acredita razonablemente un acto delictivo — **aquí es donde la IA de Vigix es el activo
diferenciador**. El Art. 44 de la ley hace responsable a la empresa por alarmas falsas
no verificadas (falta menor, juzgado de policía local, denuncia de Carabineros).

### Lo que NO está publicado (hay que preguntarlo directo)
- **Protocolo técnico y homologación a Alpha III**: la palabra "Alpha" NO aparece ni una
  vez en la ley ni el reglamento. Es normativa interna de Carabineros. Probablemente sea
  un trámite adicional ante la Prefectura OS-10, separado de la autorización.
  → **Acción: contactar directo a la Prefectura de Seguridad Privada OS-10.**
- Costos del trámite e implementación: nada publicado (el trámite estatal probablemente
  es gratuito, no confirmado).

### Sin distinción casa vs. local comercial vs. strip center
La ley regula por tipo de actividad de la empresa prestadora, no por tipo de cliente.
Mismos requisitos para domicilios, locales y empresas.

### Referencia de mercado
**C.R.A. Chile** (crachile.com) — CRA autorizada (Res. 2642, 11-jul-2025) con monitoreo
24/7, analítica de video, white-label y APIs (REST/WebSockets/MQTT). Modelo muy parecido
al objetivo; sirve como benchmark competitivo. Curso UChile Derecho sobre Ley 21.659
para capacitar al equipo directivo.

---

## Cómo deployar
```bash
cd ~/Developer/vigix-landing
git add -A && git commit -m "descripción"
git push origin main
vercel --prod --yes   # solo desde la Mac original (CLI autenticado ahí)
```

---

## Contexto del negocio
- **Producto:** app iOS de seguridad con IA para PyMEs chilenas
- **Backend:** Google Cloud Run — `https://vigix-backend-4x3umsakrq-uc.a.run.app`
- **Login demo:** ver credenciales en el CLAUDE.md del repo `Vigix--front` (privado)
- **Video en vivo:** WebRTC WHEP vía `relay.vigix.cl`
- **Idioma UI:** español de Chile
- **Dev principal:** Maximiliano-Ergas (Max) · socio da feedback de diseño
- **Email del usuario:** `jergash@inersa.cl`

---

## Cómo usar este archivo en una nueva sesión de Claude
Pega el contenido de este archivo al inicio del chat (o pide leerlo del repo) y Claude tendrá
todo el contexto para continuar sin preguntas.
