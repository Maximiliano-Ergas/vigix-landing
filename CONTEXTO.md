# Contexto del proyecto — Vigix.AI Landing Page

## Cuenta de GitHub
- Usuario autenticado: **Maximiliano-Ergas** (vía `gh` CLI, token activo en keyring)
- Repo de la app móvil: `Maximiliano-Ergas/Vigix--front` (React Native iOS, ya conectado a backend)
- Repo de la landing: `Maximiliano-Ergas/vigix-landing` (creado en esta sesión)

---

## Landing page — estado actual
- **Código local:** `~/Developer/vigix-landing`
- **URL en vivo:** https://vigix-landing-1.vercel.app
- **GitHub:** https://github.com/Maximiliano-Ergas/vigix-landing
- **Dashboard Vercel:** https://vercel.com/maximiliano-ergas-projects/vigix-landing-1
- **Stack:** Next.js 16 + Tailwind CSS
- **Deploy:** manual vía `vercel --prod --yes` desde `~/Developer/vigix-landing`
  - ⚠️ GitHub NO está conectado a Vercel para auto-deploy todavía — configurar en Settings → Git del dashboard de Vercel

---

## Estructura de archivos
```
~/Developer/vigix-landing/
├── app/
│   ├── globals.css       ← colores, animaciones CSS
│   ├── layout.tsx        ← metadata SEO, fuente Geist
│   └── page.tsx          ← ensambla todos los componentes
└── components/
    ├── Navbar.tsx         ← navbar fija con scroll effect
    ├── Hero.tsx           ← hero con canvas de partículas + iPhone
    ├── PhoneMockup.tsx    ← iPhone con pantalla de Eventos real de la app
    ├── Features.tsx       ← 6 cards de funciones
    ├── HowItWorks.tsx     ← 3 pasos + terminal animada  (id="servicio")
    ├── Stats.tsx          ← contadores animados          (id="ofrecemos")
    ├── CTA.tsx            ← contacto + FAQ               (id="contacto")
    └── Footer.tsx         ← footer simple
```

---

## Diseño — colores
```
background:        #111827
surface:           #1F2937
primary (azul):    #38BDF8
primaryLight:      #7DD3FC
primaryUltraLight: #0C2840
textPrimary:       #F9FAFB
textSecondary:     #9CA3AF
online/green:      #10B981
alert/red:         #EF4444
border:            #374151
```

---

## Navegación (Navbar)
`Funciones` → `#features` | `Qué ofrecemos` → `#ofrecemos` | `Dudas` → `#contacto` | `Contáctanos` → `#contacto`

---

## Secciones de la landing (en orden)
1. **Navbar** — fija, se vuelve opaca al hacer scroll
2. **Hero** — canvas de partículas, 3 stats con íconos, iPhone con pantalla de Eventos
3. **Features** (`#features`) — 6 cards
4. **HowItWorks** (`#servicio`) — 3 pasos + terminal mock
5. **Stats** (`#ofrecemos`) — contadores animados
6. **CTA + FAQ** (`#contacto`) — WhatsApp + email + formulario + 6 preguntas FAQ
7. **Footer**

---

## Pendientes críticos (en orden de prioridad)

### 🔴 Bloqueantes
1. **Número de WhatsApp falso** — en `CTA.tsx`: `const WHATSAPP_NUMBER = "56912345678"` → reemplazar con número real
2. **Correo de contacto** — `const CONTACT_EMAIL = "hola@vigix.ai"` → confirmar o cambiar a `jergash@inersa.cl`
3. **Formulario no envía nada** — `handleSubmit` en `CTA.tsx` solo muestra "¡Listo!" localmente, no manda el lead. Conectar a Formspree, Resend o similar
4. **Sin menú hamburguesa en móvil** — navbar oculta links en mobile (`hidden md:flex`) sin alternativa

### 🟠 Importantes
5. **Métricas inventadas en Stats** — 99.2%, <2s, 87% aparecen en `Stats.tsx`. Respaldar con datos reales o suavizar
6. **Sin prueba social** — no hay testimonios, logos de clientes ni "ya protegemos X locales"
7. **Sin precio o señal de precio** — las PyMEs lo primero que buscan
8. **Sin política de privacidad** — importante para producto de vigilancia con video (Ley 19.628 Chile)

### 🟡 Mejoras menores
9. **Sin favicon ni imagen OG** — el link se ve feo al compartir por WhatsApp/redes
10. **Dominio propio** — el usuario tiene dominio pero no lo ha conectado aún
11. **Sin analítica** — agregar Vercel Analytics (1 línea)
12. **Animaciones sin `prefers-reduced-motion`**

---

## Cómo deployar (mientras no esté conectado a GitHub)
```bash
cd ~/Developer/vigix-landing
# hacer cambios...
git add -A && git commit -m "descripción"
git push origin main
vercel --prod --yes
```
El `gh` CLI y `vercel` CLI ya están autenticados en la Mac original.

---

## Contexto del negocio
- **Producto:** app iOS de seguridad con IA para PyMEs chilenas
- **Backend:** Google Cloud Run — `https://vigix-backend-4x3umsakrq-uc.a.run.app`
- **Login demo:** ver credenciales en el CLAUDE.md del repo `Vigix--front` (privado)
- **Video en vivo:** WebRTC WHEP vía `relay.vigix.cl`
- **Idioma UI:** español de Chile
- **Dev principal:** Maximiliano-Ergas (Max)
- **Email del usuario:** `jergash@inersa.cl`

---

## Cómo usar este archivo en una nueva sesión de Claude
Pega el contenido de este archivo al inicio del chat y Claude tendrá todo el contexto necesario para continuar el trabajo sin preguntas.
