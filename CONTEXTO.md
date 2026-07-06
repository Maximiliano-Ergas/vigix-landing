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

## Alpha III (Carabineros) — investigado 2026-07-05
Para conectar Vigix a Alpha III (despacho de patrullas) **no hay API pública**; el acceso es
regulatorio: hay que ser Central Receptora de Alarmas (CRA) autorizada bajo la **Ley 21.659**
(Subsecretaría de Prevención del Delito, vigente nov-2025).
- **Opción recomendada (corto plazo):** alianza B2B con una CRA ya homologada
  (Vigia, Viewcam, APRESER, Federal) — Vigix pone la IA, la CRA la conexión legal.
- **Mediano plazo:** constituir empresa de seguridad electrónica propia con CRA.
- **Alternativa:** integrarse a SITIA (sitia.gob.cl), plataforma estatal de IA.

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
