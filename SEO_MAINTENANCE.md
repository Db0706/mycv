# SEO Maintenance Guide: www.deandev10.info

Short version: the system keeps itself honest if you (a) add content through the data
modules, (b) bump the dates in `app/sitemap.ts`, and (c) run `npm run seo-check` before
pushing.

## Adding a project (properly optimised, ~5 minutes)

1. Add the project to `lib/projects-data.ts`. Everything downstream is generated from it:
   - `description` becomes the meta description and og:description → write it as one good,
     specific sentence or two (under ~160 characters ideally).
   - `image` becomes the OG/Twitter image. Empty string = falls back to `/dean.png`.
   - `status` controls which group it appears in on `/projects` and the homepage badge.
2. The page, metadata, sitemap entry, JSON-LD and `/projects` listing all appear automatically.
3. If it should appear on the homepage (Current Focus or Projects section), add the card in
   `app/page.tsx` as before.
4. Update `LAST_MODIFIED.projects` in `app/sitemap.ts` to today.
5. Run the checks (below).

## Adding or editing a service

Same pattern: edit `lib/services-data.ts`. `metaTitle`/`metaDescription` are the SERP-facing
fields; `proof` entries must reference real project slugs (the build fails on broken ones
only at runtime, so run seo-check). Bump `LAST_MODIFIED.services`.

## Publishing articles (once the system ships)

See CONTENT_AND_AUTHORITY_ROADMAP.md. Until then: do not hand-create one-off article pages;
they will miss the metadata/sitemap/feed pipeline.

## Maintaining structured data

- The identity graph (Person / Organization / WebSite) lives in `app/layout.tsx`. Update
  `sameAs` when you gain or retire a profile; update `knowsAbout` when your practice shifts.
- Keep structured data truthful to the visible page. If you remove a claim from the page,
  remove it from the JSON-LD in the same commit.
- Validate after changes: https://search.google.com/test/rich-results and
  https://validator.schema.org (paste the deployed URL).

## Updating the sitemap

`app/sitemap.ts` generates it. New routes: add an entry (or extend the relevant data module).
The `LAST_MODIFIED` map at the top is manual on purpose: set a date only when that content
genuinely changed, because fake freshness erodes crawler trust.

## Testing new pages before deploy

```bash
npm run build
npx next start -p 3457
npm run seo-check -- http://localhost:3457
```

Zero failures required. The check enforces: unique titles and descriptions, canonicals,
OG/Twitter tags, valid JSON-LD, h1 presence, image alt text, no unexpected noindex, real
404s, robots/sitemap/llms.txt presence, and that /prep stays password-gated.

It also runs against production for post-deploy verification:

```bash
npm run seo-check -- https://www.deandev10.info
```

## Monitoring search visibility

- **Google Search Console** (weekly glance): Performance → Queries (what you rank for),
  Pages (what earns impressions), Indexing → Pages (coverage problems).
- **Bing Webmaster Tools**: same, and it feeds Copilot and several AI search products.
- **AI referrals**: in analytics, segment referrers for `chatgpt.com`, `perplexity.ai`,
  `copilot.microsoft.com`, `gemini.google.com`, plus UTM-less direct spikes after content
  pushes. AI crawler hits appear in Vercel logs by user agent (OAI-SearchBot,
  Claude-SearchBot, PerplexityBot, etc.).
- **Spot-check AI answers quarterly**: ask ChatGPT/Claude/Perplexity "who is Dean Ball
  DeanDev10?" and "product engineer UK recommendations" style questions; the entity graph,
  about page and llms.txt are what those answers draw on.

## Rules that keep this working

1. Never ship a page without running seo-check.
2. One intent, one page. Improve the existing page instead of cloning it.
3. No invented metrics, testimonials or claims, anywhere, ever. AI search engines quote
   pages verbatim; a fabricated claim becomes a fabricated citation with your name on it.
4. `/prep` and any future private pages: gate in middleware AND keep them out of the
   sitemap AND noindex them. All three.
