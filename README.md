# ShopChina Global

*From China to Your Doorstep.* Purchasing and sourcing platform for 1688, Taobao, Pinduoduo and Xianyu.

Stack: Next.js (App Router) · TypeScript · Tailwind CSS · Zod · Supabase (phase 4) · Vercel.

## Run it

Requires Node 20+ (Node 22.6+ to run `npm test`).

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run typecheck
npm test           # URL detection + catalogue logic tests
```

## Deploy

Push to GitHub, import the repo in Vercel, set the env vars from `.env.example` as each phase needs them.

## Status

**Phase 2 done (awaiting your approval):** product catalogue at `/search`, marketplace overview `/marketplaces`, product details `/products/[id]`, compare `/compare`. See `docs/MARKETPLACE_ADAPTERS.md` for how live APIs plug in.

- `ENABLE_DEMO_DATA`: demo fixtures default to ON in development and OFF in production; `.env.example` sets `false`, so set `true` in your own `.env.local` to preview the catalogue layout. Never enable it on the live site. Demo items are labelled "Demo item" everywhere and have no seller, rating or source link.
- With demo off and no API credentials, `/search` shows an empty state pointing to Buy for Me.

**Phase 1 done:** design system (tokens in `tailwind.config.ts`, components in `globals.css`), responsive header with mobile menu, footer, homepage with all requested sections, safe marketplace URL detection.

Routes for later phases show a "Coming in phase N" page via `src/app/[...slug]/page.tsx`. Remove the entry from `PLANNED_PAGES` in `src/lib/site.ts` when you build the real page.

### Honest limitations right now
- No live product data. "Popular searches" are search ideas, not fake listings.
- Homepage URL field only validates and forwards to `/buy-for-me`; the form arrives in phase 3.
- No marketplace API access is assumed. Phase 3 uses manual product-link quotation; phase 9 adds adapters only where you hold authorised credentials.

## Structure

```
src/
  app/            routes, layout, global CSS
  components/
    layout/       Header, Footer
    home/         HeroSearch (client), homepage sections
    ui/           Logo
  components/products/  ProductCard, FilterPanel, Gallery, Pagination, EmptyState, CompareControls, badges, PriceBlock
  lib/
    marketplaces.ts   supported marketplaces + URL validation (tested)
    site.ts           brand copy, navigation, planned routes
    currency.ts       CNY formatting; conversion returns null until rates exist
    compare-store.ts  client compare list (localStorage, max 4)
    products/         types, Zod schema, adapters, catalog service, search logic, demo data
```

## Roadmap
2 Catalogue/search UI · 3 Buy-for-me · 4 Supabase + auth + RLS · 5 Admin + quotations · 6 Customer dashboard + tracking · 7 Currency/shipping/notifications · 8 Paystack · 9 Authorised marketplace adapters · 10 Testing, security review, deploy.
