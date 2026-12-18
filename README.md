# ServiceFlow — Multi-Tenant QR Service Platform

ServiceFlow is a multi-tenant B2B SaaS web application built for medium-sized service businesses—restaurants, cafes, salons, spas, hotels, clinics, and repair bays. Guests scan a spot-specific QR code (`/s/[businessSlug]?spot=12`) with zero login to browse specials, customize items, send orders to a shared visit tab, track live status, and settle bills online or at the counter.

---

## Core Capabilities

- **Domain-Neutral Architecture**: Built around `business`, `branch`, `spot`, `offering`, `special`, `offer`, `visit`, `order`, `bill`, and `payment`—adaptable across restaurants, salons, hotels, and clinics (`src/config/business-types.ts`).
- **Guest Design Studio (`/app/design`)**: Switch between 7 tailored venue presets (`Warm Bistro`, `Luxury & Fine Dining`, `Family Friendly`, `Small Shop & Express`, `Serene Salon & Spa`, `Grand Hotel & Suites`, `Crisp Clinic & Studio`), customize typography pairings, catalog layouts (`cards`, `editorial`, `showcase`, `compact`), and colors with live preview (`src/config/themes.ts`).
- **Offering Catalog with Camera Capture & Upload (`/app/offerings`)**: Upload JPG/PNG/WebP images (up to 5 MB, magic-byte verified, EXIF metadata stripped via Canvas re-encoding) or snap photos directly from a device camera (`src/components/offerings/offering-image-picker.tsx`).
- **Spots & Print-Ready QR Studio (`/app/spots`)**: Generate PNG, SVG, A5 PDF table tents, and bulk A4 QR sheets (`src/lib/qr/generator.ts`), plus per-spot abuse blocking.
- **No-Login Guest Ordering (`/s/[businessSlug]?spot=12`)**: Lightweight mobile catalog (`<150 KB` First Load JS budget), today's specials, bottom-sheet cart, idempotent rate-limited order dispatch (`POST /api/orders/create`), and live order status stepper.
- **Staff Live Orders Kanban & Thermal Tickets (`/app/orders`, `/staff/print/[orderId]`)**: Synthesized Web Audio chime + haptic alerts, 1-tap order progression (`Received` → `Preparing` → `Ready` → `Served`), manual walk-in ordering, open tab cash settlement, and 80mm/58mm POS print layout.
- **Billing, Receipts & Daily Closing (`/s/[businessSlug]/bill/[visitToken]`, `/app/reports/daily`)**: Configurable inclusive/exclusive tax calculation (`src/lib/billing/tax-engine.ts`), sequential invoices (`SF-YYYY-XXXXX`), downloadable A4 PDF tax invoices (`jspdf`), WhatsApp receipt sharing, and tender reconciliation CSV export.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling & Motion**: Tailwind CSS, Framer Motion (`MotionConfig` with `prefers-reduced-motion`)
- **Data Layer & Multi-Tenancy Types**: Strict multi-tenant TypeScript schema (`src/types/database.types.ts`) and zero-setup local storage fallback store (`src/lib/store/`) ready for Supabase integration
- **Validation & Security**: Zod, token-bucket rate limiting, text sanitization, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
- **Documents & QR**: `qrcode`, `jspdf`
- **Testing & Linting**: Vitest, ESLint (`next lint`), TypeScript (`tsc --noEmit`)

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (optional—local fallback store runs out of the box):
   ```bash
   cp .env.example .env.local
   ```
   See `.env.example` for `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `STRIPE_SECRET_KEY`, and `STRIPE_WEBHOOK_SECRET`.

3. **Run development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Verify quality gates**:
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run test
   npm run build
   ```

---

## Key Routes

| Area | Route |
| :--- | :--- |
| Marketing & Interactive Simulator | `/` |
| Pricing / How It Works / Book Demo | `/pricing`, `/how-it-works`, `/book-demo` |
| Auth & 4-Step Venue Onboarding | `/login`, `/signup`, `/onboarding` |
| Owner Overview & Plan Billing | `/app`, `/app/billing`, `/app/settings` |
| Guest Design & Theme Studio | `/app/design` |
| Offerings Catalog & Photo Capture | `/app/offerings` |
| Spots Manager & Bulk QR Export | `/app/spots` |
| Live Staff Kanban & Walk-In Entry | `/app/orders` |
| Daily Closing & CSV Reconciliation | `/app/reports/daily` |
| Thermal Kitchen Ticket View | `/staff/print/ord-1` |
| Customer QR Ordering & Bill Flow | `/s/the-artisan-bistro?spot=12` |

---

## Deployment (Vercel + Supabase)

1. Push this repository to GitHub and import it into Vercel.
2. Set the production environment variables from `.env.example` in Vercel Project Settings (never expose `SUPABASE_SERVICE_ROLE_KEY` client-side).
3. Set `NEXT_PUBLIC_APP_URL` to your production domain so generated spot QRs resolve to your live host.
4. Connect your Supabase project and configure RLS policies matching the tenant interfaces in `src/types/database.types.ts`.
