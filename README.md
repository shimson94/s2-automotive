# S2 Automotive — Website

Website for S2 Automotive, a Birmingham-based vehicle transport and recovery business: trade transport for dealerships (nationwide), plus breakdown and accident recovery (West Midlands). Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

## Configuration

- **Business details**: `src/lib/site.ts` (phone, email, coverage areas, availability).
- **Services**: `src/lib/services.ts`. Each service has an audience (`trade`, `recovery`, `private`), "ideal for" list, process steps, inclusions and FAQs. Service pages are generated from this file.
- **FAQs**: `src/lib/faqs.ts` (general, trade, recovery).
- **Env vars**: see `.env.example`.
  - `NEXT_PUBLIC_FORMSPREE_ID`: quote form submissions go to Formspree.
  - `ANTHROPIC_API_KEY`: optional; powers the chat assistant (keyword fallback without it).
  - `NEXT_PUBLIC_GA_ID`: optional Google Analytics.

## Key routes

- `/` homepage with quick quote (postcodes are passed to the quote form)
- `/services` and `/services/[slug]`
- `/dealerships`: trade landing page
- `/contact`: quote form with transport / trade account / recovery modes (`?type=transport|trade|recovery&from=&to=`)
- `/about` · `/faqs` · `/sitemap.xml` · `/robots.txt`

## Deploy to Vercel

Push to GitHub, import in Vercel, add the env vars from `.env.example`, and deploy.
