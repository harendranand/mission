# Satyadham Herbal — Mission storefront

A modern commerce + content demo for **Satyadham Herbal** (Ayurvedic wellness, under
Poorvanchal Mahila Samaj Kalyan Sangh), replacing the old WordPress site. Built to be
fast, editable, and Cloudflare-ready.

## Stack

- **Next.js 16** (App Router, React 19, Turbopack) + **TypeScript**
- **Tailwind CSS v4** with a brand theme (saffron / maroon / gold / Ayurveda green)
- Hand-rolled **shadcn/ui-style** components (Radix primitives) + **lucide** icons
- **Zustand** cart (persisted to localStorage)
- **Cloudflare Workers** deploy via **@opennextjs/cloudflare**

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build (Turbopack)
```

## Deploy to Cloudflare (the "later" step)

```bash
pnpm approve-builds        # one-time: allow esbuild/workerd post-install scripts
pnpm preview               # build + run the Worker locally
pnpm deploy                # build + deploy to Cloudflare (needs `wrangler login`)
```

`wrangler.jsonc` and `open-next.config.ts` are pre-configured. Point the
Cloudflare project at `harendranand.com` (or a subdomain) when ready.

## Editing content (no code knowledge needed for data)

Everything is plain data — no CMS yet:

| What | File |
| --- | --- |
| Products (name, price, pack, image, copy) | `src/lib/products.ts` |
| Organizations / homepage panels | `src/lib/orgs.ts` |
| Brand name, WhatsApp number, phones, address | `src/lib/site.ts` |
| Gallery photos | `src/app/gallery/page.tsx` |
| Images | `public/products`, `public/orgs`, `public/gallery`, `public/brand` |

## Routes

`/` home · `/shop` (+ `?category=`) · `/product/[slug]` · `/organizations` (+ `/[slug]`)
· `/gallery` · `/about` · `/contact` · `/checkout`

## Demo notes / TODO before launch

- **Commerce flow:** catalog + cart + **WhatsApp order** & **Cash-on-Delivery** (no online
  payment gateway). Razorpay can be added later.
- **WhatsApp number** in `src/lib/site.ts` is a placeholder (`919004565215`) — confirm it.
- **Prices** are demo placeholders in ₹; only **Satdham Pain Relief** has a real product
  photo. Other products show a branded placeholder until real photos are added to
  `public/products`.
- **Medical claims** are softened to "traditional Ayurvedic wellness support" with a
  disclaimer (`DISCLAIMER` in `src/lib/products.ts`). Get a legal review before selling.
- Consider a headless CMS (Sanity / Payload) so non-technical staff can edit products.
