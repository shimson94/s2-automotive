# S2 Automotive — Website

Premium website for S2 Automotive, independent mechanics & car sales in Birmingham, UK. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Supabase.

## Runs out of the box

The site works immediately in **demo mode** — no keys required. Every integration degrades gracefully:

| Feature | Without keys (demo mode) | With keys |
|---|---|---|
| Booking calendar | Demo availability pattern | Live slots from Supabase |
| Reg lookup | Realistic generated vehicle data | Real DVLA lookups |
| AI chatbot | Smart keyword answers | Claude-powered answers |
| Customer portal | Demo dashboard, no login | Magic-link login + real data |
| Admin dashboard | Demo bookings, local status changes | Live bookings, persisted changes |

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

## Full setup (production)

1. **Supabase** — create a project at supabase.com, then in the SQL editor run `supabase/schema.sql` followed by `supabase/seed.sql`. Copy the project URL + anon key into `.env.local` (see `.env.example`).
2. **Anthropic** — add `ANTHROPIC_API_KEY` from console.anthropic.com to power the chatbot.
3. **DVLA** — register at the DVLA developer portal for a free Vehicle Enquiry Service key, set `DVLA_API_KEY`.
4. **Admin** — set `ADMIN_PASSCODE` (default `s2admin`). Visit `/admin`. For production, also set `is_admin = true` on your profile row in Supabase and rely on RLS.
5. **Google Analytics** — set `NEXT_PUBLIC_GA_ID`.
6. **Business details** — edit `src/lib/site.ts` (phone, address, hours, map embed URL, Google rating).

## Deploy to Vercel

Push to GitHub → import in Vercel → add the env vars from `.env.example` → deploy. No other config needed.

## Adding real photos

Placeholder tiles (`ImagePlaceholder`) mark every spot expecting photography. Drop images into `public/images/` and replace the placeholder with `next/image`. Priority shots: workshop floor (hero), diagnostic scanner in use, team portraits, before/after repairs.

## Key routes

- `/` homepage · `/services` (+ per-service pages) · `/booking` (wizard: reg lookup → service → calendar → details → confirm)
- `/portal` customer portal (magic-link auth) · `/admin` dashboard (passcode)
- `/gallery` · `/blog` · `/faqs` · `/contact` · `/sitemap.xml` · `/robots.txt`

## Architecture notes

- **Booking flow**: `src/components/booking/BookingWizard.tsx`. Inserts into `bookings` with RLS insert policy for anonymous customers; slot availability read from the `booked_slots` view.
- **Quote engine**: `src/lib/quote.ts` — transparent multipliers (engine size, fuel, marque, age, urgency) on top of per-service guide prices in `src/lib/services.ts`.
- **Status tracking**: `bookings.status` enum + `booking_status_history`; admin updates cascade to the portal tracker.
- **Chatbot**: `src/app/api/chat/route.ts` — Claude Haiku with a grounded system prompt; keyword fallback without a key.
- **SEO**: LocalBusiness (AutoRepair) schema in the layout, Service schema per service page, FAQPage schema on /faqs, sitemap + robots.

## Suggested next steps

- Confirmation email/SMS via Resend + Twilio (hook into the booking insert with a Supabase Edge Function)
- Photo upload to the Supabase `photos` storage bucket in the booking wizard
- Live Google Reviews via the Places API
- Car sales inventory section (schema pattern mirrors `services`)
