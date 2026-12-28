# Glory Beauty Studio — Website Proposal Demo

A responsive, editorial boutique beauty salon website demo designed specifically for **GLORY BEAUTY STUDIO** in Raju Colony, Balanagar, Hyderabad, Telangana.

Built with **React, TypeScript, Vite, Tailwind CSS v4, React Router, Motion for React, Lucide React, React Hook Form, and Zod**.

> **Important:** This repository ships in **Client Proposal Demo Mode** (`VITE_DEMO_MODE=true`) with search engine indexing disabled (`noindex, nofollow`). Form submissions render a local preview only—no personal data is transmitted or stored.

---

## Quick Start

```bash
npm install
npm run dev
```

Available scripts:

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the Vite local development server |
| `npm run typecheck` | Runs strict TypeScript checks (`tsc --noEmit`) |
| `npm run lint` | Runs ESLint across all `.ts` and `.tsx` files |
| `npm run build` | Type-checks and builds the production bundle to `dist/` |
| `npm run preview` | Serves the compiled `dist/` bundle locally |

---

## Routes Included

- `/` — Editorial homepage (Announcement Bar, Header, Split-Screen Hero, Trust Snapshot, Services & Proposed Preview, About, Why Choose Us, Gallery Preview, Reviews Snapshot, 4-Step Process, FAQ Accordion, Final CTA, Footer + Map)
- `/about` — Studio introduction, philosophy, mood imagery, configurable hidden team section
- `/services` — Filterable catalogue separating confirmed vs. proposed services, linking directly to prefilled `/appointment?service=...`
- `/gallery` — Masonry visual moodboard with category filters, lazy loading, keyboard-accessible lightbox, and touch swipe support
- `/reviews` — Configurable public Google rating snapshot and Google Business Profile link (zero fabricated reviews)
- `/contact` — Studio details, lazy-loaded Google Maps embed, Directions CTA, and contact enquiry form
- `/appointment` — Validated Indian mobile & date appointment request form with honest demo preview state and optional production API hook
- `/privacy-policy` — Transparent demo data handling and third-party embed notice
- `*` — Custom 404 page

---

## Demo Mode vs. Production Mode

| Feature | Demo Mode (`VITE_DEMO_MODE=true`) | Production Mode (`VITE_DEMO_MODE=false`) |
| --- | --- | --- |
| Appointment & Contact Forms | Validates details, formats a WhatsApp enquiry message, and redirects to WhatsApp (`wa.me/919010383822`) with a fallback button | Sends `POST` JSON payload to `VITE_APPOINTMENT_API_URL` / `VITE_CONTACT_API_URL` |
| Search Engine Indexing | `noindex, nofollow` meta + `Disallow: /` in `robots.txt` | Set `VITE_ALLOW_INDEXING=true`, update `robots.txt` and `public/sitemap.xml` |
| WhatsApp Enquiries | Enabled with listed phone `+91 90103 83822` (confirm with owner before launch) | Override `VITE_WHATSAPP_NUMBER` or disable with `VITE_WHATSAPP_ENABLED=false` |
| Reviews | Shows only public Google snapshot & external profile link | Add genuine owner-approved excerpts to `src/data/reviews.ts` |
| Pricing & Proposed Services | Displays *"Enquire for pricing."* and marks optional categories as pending | Update `src/data/services.ts` with verified offerings, rates, and durations |

Copy `.env.example` to `.env.local` to configure environment flags without touching code. Never commit API secrets to frontend environment variables.

---

## Unverified Business Details Requiring Owner Approval

Before launching publicly, confirm each of the following with the studio owner:

1. **Sunday timings** — currently marked as *Unconfirmed — please call* (`src/config/business.ts`).
2. **Official WhatsApp Business number** — integration is disabled until confirmed.
3. **Official email address & social media profiles** — intentionally omitted until verified.
4. **Confirmed service list, pricing, and durations** — `Hair treatments`, `Bridal makeup`, `Party makeup`, `Manicure`, `Pedicure`, `Waxing`, and `Beauty packages` are marked as *proposed / pending confirmation*.
5. **Real studio & work photography** — replace illustrative assets in `public/images/` and update `src/data/gallery.ts`.
6. **Genuine customer review excerpts** — add only owner-approved quotes to `src/data/reviews.ts` (if desired).
7. **Live Google rating & review count snapshot** — verify `4.9 / 5` and `41 reviews` in `src/config/business.ts`, or set `showSnapshot: false` to hide.
8. **Team members & studio history / owner name** — `team.enabled` is `false` until approved details are supplied.
9. **Production domain & legal Privacy Policy** — update `VITE_SITE_URL`, `public/robots.txt`, `public/sitemap.xml`, and `src/pages/PrivacyPolicy.tsx`.
10. **Appointment backend integration** — connect a secure API endpoint with server-side validation, rate limiting, and spam protection before switching `VITE_DEMO_MODE=false`.

---

## Image Attribution & Replacement Record

All images in `public/images/` are locally stored editorial demo assets generated specifically for this proposal to maintain warm ivory/natural lighting consistency without scraping Google Maps or hotlinking external URLs. **None depict actual Glory Beauty Studio customers, staff, or premises**, and they are visibly labelled as illustrative demo imagery in the UI.

| File | Used For | Attribution |
| --- | --- | --- |
| `public/images/hero-portrait.jpg` | Hero portrait & gallery | Generated editorial demo asset |
| `public/images/studio-interior.jpg` | About section, studio mood & packages placeholder | Generated editorial demo asset |
| `public/images/service-hair.jpg` | Haircuts & Hair Care | Generated editorial demo asset |
| `public/images/service-facial.jpg` | Facial Clean-Ups | Generated editorial demo asset |
| `public/images/service-brows.jpg` | Eyebrow Grooming | Generated editorial demo asset |
| `public/images/gallery-skincare.jpg` | Skin Care gallery & proposed placeholders | Generated editorial demo asset |
| `public/images/gallery-makeup.jpg` | Soft evening makeup gallery & proposed category | Generated editorial demo asset |
| `public/images/service-bridal.jpg` | Proposed Bridal Makeup category & festive gallery | Generated editorial demo asset |

To replace with genuine studio photography, overwrite the matching file in `public/images/` (or update paths in `src/data/services.ts` and `src/data/gallery.ts`) and set `isIllustrative` / `isIllustrativeImage` to `false`.

---

## Brand Logo Assets

Original, replaceable SVG brand marks created specifically for Glory Beauty Studio:

- Horizontal nav mark & stacked monogram: `src/components/common/BrandLogo.tsx`
- Square favicon: `public/favicon.svg`

Replace either with the owner's approved logo SVG/PNG when supplied.

---

## Deployment (Vercel / SPA Hosting)

The repository includes `vercel.json` with:

- SPA fallback rewrite (`/(.*)` → `/index.html`) so deep links like `/services`, `/appointment`, and `/contact` resolve cleanly.
- Security response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Long-term immutable cache headers for `/images/*`.

Deploy directly by importing the repository in Vercel (`npm run build`, output directory `dist`).
