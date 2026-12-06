# Migración Livendia → Cloudflare Workers (0 € de hosting)

Objetivo: **un solo proveedor** (Cloudflare: dominio opcional + CDN + app Next.js) y **no pagar Vercel Pro**.

Supabase, Stripe y Resend siguen en sus planes gratuitos / de pago actuales; esto solo sustituye **Vercel**.

## Por qué Cloudflare y no otro “gratis”

| Opción | Un solo sitio | 0 € real | Next.js completo (API + panel) |
|--------|---------------|----------|--------------------------------|
| **Cloudflare Workers + OpenNext** | Sí | Sí (plan Workers Free) | Sí (con adaptador) |
| Vercel Hobby | Sí | Sí | No comercial / límites |
| Oracle Free VPS | Sí | Sí | Sí (`next start`) pero tú operas el servidor |
| Netlify / Render free | Sí | Parcial | Suele dormir o limitar funciones |

Livendia encaja bien en Cloudflare: **marketing estático en build** (`revalidate = false`) → la mayoría del tráfico SEO son **activos estáticos** (sin coste de invocaciones Worker en el modelo actual de Cloudflare).

## Límites del plan Free (importante)

- **100 000 invocaciones Worker / día** (panel, API, SSR dinámico). Con vuestro tráfico actual suele sobrar.
- **~10 ms de CPU por petición** en Worker Free: el trabajo “pesado” (Supabase, Stripe) va en `fetch` y **no cuenta como CPU**; los crons largos pueden acercarse al límite → usamos **GitHub Actions** para llamar a `/api/cron/*` (gratis en repo privado con minutos incluidos).
- **Sin tarjeta** para Workers Free; en el dashboard, activar **Workers spending limit = 0** si aparece la opción.
- No contratar **Workers Paid (5 $/mes)** salvo que los límites fallen en producción.

## Requisito técnico

`@opennextjs/cloudflare` exige **Next.js ≥ 16.4.5** (el repo estaba en 16.2.6). La migración incluye ese bump menor.

## Pasos (orden)

### 1. Cuenta Cloudflare

1. Crear cuenta en [cloudflare.com](https://www.cloudflare.com/) (sin tarjeta).
2. Si `livendia.com` ya está en Cloudflare como DNS: perfecto. Si no: **Add site** → plan **Free** → cambiar nameservers en el registrador.
3. **Workers & Pages** → conectar GitHub `danielhdz3-ai/livendia` (rama `master`) **o** desplegar con `npm run deploy:cf` desde tu máquina con `wrangler login`.

### 2. Variables de entorno

Copiar desde Vercel a Cloudflare (**Settings → Variables** del proyecto Worker/Pages):

- Todas las `NEXT_PUBLIC_*`, Supabase, Stripe, Resend, Upstash, `CRON_SECRET`, Turnstile, etc.
- En local: `.dev.vars` (no commitear; ver `.dev.vars.example`).

### 3. Build en Cloudflare (CI)

Comando de build recomendado:

```bash
npm ci
npm run build:cf
```

Artefacto: carpeta `.open-next/` generada por OpenNext.

Variables de build:

```bash
NEXT_TELEMETRY_DISABLED=1
```

### 4. Crons (sustituto de `vercel.json`)

Los dos jobs de Vercel pasan a **GitHub Actions** (`.github/workflows/cron-livendia.yml`), que hace `GET` con `Authorization: Bearer $CRON_SECRET` igual que hoy.

En Cloudflare también puedes añadir Cron Triggers en `wrangler.jsonc` más adelante; Actions evita depender del CPU limit del cron en Free.

### 5. DNS y corte

1. Desplegar a `livendia.pages.dev` o `*.workers.dev` y probar checkout, login, webhook Stripe (modo test).
2. En Cloudflare DNS: `livendia.com` → CNAME al host de Pages/Workers que indique el wizard.
3. Quitar dominio en Vercel para no servir doble.
4. **Cancelar o degradar Vercel Pro** cuando 48 h estén estables.

### 6. Stripe

Actualizar endpoint de webhook si cambia la URL (sigue siendo `https://livendia.com/api/stripe/webhook`).

### 7. Checklist de humo

- [ ] Landing estática (ej. `/gestoria/valencia`)
- [ ] Botón Contratar → Stripe Checkout
- [ ] Webhook crea pedido
- [ ] Login `/dashboard`
- [ ] Subida documento
- [ ] `/api/cron/remind-pending-docs` con Bearer
- [ ] `sitemap.xml` / `robots.txt`

## Scripts npm

| Script | Uso |
|--------|-----|
| `npm run dev` | Desarrollo local (sin cambios) |
| `npm run build` | Build Vercel/Node clásico |
| `npm run build:cf` | Build OpenNext para Cloudflare |
| `npm run preview:cf` | Preview local en runtime Workers |
| `npm run deploy:cf` | Deploy con Wrangler (CLI) |

## Rollback

Mantener el proyecto en Vercel **sin borrar** hasta el corte DNS. Reapuntar DNS a Vercel restaura el estado anterior en minutos.

## Estado del repo (POC)

- `npm run build:cf` **completa correctamente** en este proyecto (Next 16.4.5 + OpenNext 1.20.20).
- En **Windows**, OpenNext avisa que el deploy/preview es más fiable en **WSL** o en el **CI de Cloudflare** (Linux). Usa el build remoto de Cloudflare conectando GitHub en lugar de `deploy:cf` desde PowerShell si ves fallos raros.
- Tras el corte: desactiva los crons en Vercel (`vercel.json`) para no duplicar jobs con GitHub Actions.