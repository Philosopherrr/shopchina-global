# Connecting marketplace APIs (Phase 9 guide)

Nothing in this project scrapes marketplace sites or bypasses their protections. Live listings appear only when you hold **authorised** API access for a marketplace.

## How it fits together
```
UI  <--  NormalizedProduct  <--  Zod validation  <--  MarketplaceAdapter  <--  authorised API
        (types.ts)              (schema.ts)            (adapters.ts)
```
- `src/lib/products/adapters.ts`: one adapter per marketplace. Each is `not_configured` until all of its `requiredEnv` variables are set.
- `src/lib/products/catalog.ts`: calls configured adapters, validates their output, merges, then filters/sorts/paginates.
- `src/lib/products/schema.ts`: **rejects** (never repairs) any product that is not https-only, has a mismatched `sourceUrl` host, has a bad id, or is flagged demo.

## To connect one marketplace
1. Obtain API access through that marketplace's official open-platform or partner programme, and read its terms (rate limits, permitted uses, data retention, translation rights).
2. Add the credentials to Vercel/`.env.local` (server only; never `NEXT_PUBLIC_`). Env var names in `adapters.ts` are placeholders: rename to match the provider.
3. Implement `search` and `getProduct` for that adapter. Map every field into `NormalizedProduct`. Use `null`/omit for anything the API doesn't supply. Never guess.
4. Set `titleTranslation` honestly (`machine`, `human`, `not_translated`). Keep `originalTitle`.
5. Add tests in `src/lib/products/` using recorded sample responses.
6. Replace plain `<img>` with `next/image` and add the marketplace CDN hosts to `images.remotePatterns` in `next.config.mjs`.
7. Move filtering/pagination to the API query when catalogues are large (today it filters in memory, which is fine for demo-sized data only).

## Known limitations
| Item | Status |
|---|---|
| Live search for any marketplace | Not implemented, no credentials |
| Chinese→English translation | Not implemented (no translation provider chosen) |
| Exchange-rate conversion | Placeholder until Phase 7 |
| Seller info / ratings | Shown only if an adapter supplies them; none are invented |
