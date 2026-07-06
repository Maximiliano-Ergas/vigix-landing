# Vigix.AI — Landing Page

Landing de [Vigix.AI](https://vigix-landing-1.vercel.app): seguridad con inteligencia artificial para PyMEs chilenas. Detección de personas, vehículos y movimiento en tiempo real, con alertas al iPhone en menos de 2 segundos.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19**
- **Tailwind CSS 4** con design tokens propios (ver `app/globals.css`)
- **framer-motion** para animaciones de scroll (componente `Reveal`)
- **lucide-react** para iconografía
- **Vercel** (hosting + Analytics)

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run lint
```

## Estructura

```
app/
  layout.tsx            # metadata SEO, viewport, Analytics
  page.tsx              # ensambla secciones + JSON-LD
  globals.css           # design tokens, gradiente de marca, animaciones
  icon.svg              # favicon de marca
  opengraph-image.tsx   # imagen OG generada en build
  apple-icon.tsx        # ícono iOS generado en build
  robots.ts / sitemap.ts
components/
  Navbar, Hero, Features, HowItWorks, Stats, Pricing, CTA, Footer
  Reveal.tsx            # animaciones de reveal reutilizables
  ChileFlag.tsx         # bandera 🇨🇱 como SVG (consistente en todo dispositivo)
lib/
  site.ts               # ⚙️ contacto, URLs, WhatsApp — editar AQUÍ
  faqs.ts               # preguntas frecuentes (UI + JSON-LD)
```

## Configuración importante

Los datos de contacto viven en **`lib/site.ts`**:

- `whatsappNumber` — ⚠️ aún es un placeholder, reemplazar con el número real
- `contactEmail` — correo público mostrado en la página
- `leadsEmail` — casilla que recibe los leads del formulario (vía FormSubmit; requiere activación única por correo)
- `url` — actualizar cuando se conecte el dominio propio

## Deploy

```bash
git push origin main      # GitHub (no conectado a Vercel aún)
vercel --prod --yes       # deploy manual a producción
```

Más contexto del proyecto en [CONTEXTO.md](./CONTEXTO.md).
