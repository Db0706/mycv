# SEO Implementation Report: www.deandev10.info

Implementation date: 25 December 2026. Rebased onto the latest `origin/main` (Dev10 Ventures,
My Routine pages, Nocturne R&D rewrite, SLOPS/How We Met/Split Room live, new statuses) before
finalising. All changes are committed locally and **not yet deployed**; production deploy
happens when Dean pushes `main` after review.

## Changes completed

### Technical SEO foundation

| Change | Files |
|---|---|
| Site-wide metadata: default + template titles, UK-English description, `metadataBase` on the canonical www domain, canonical URL, OG + Twitter cards, explicit robots directives | `app/layout.tsx` |
| Deprecated `viewport`-in-metadata moved to the `viewport` export; `themeColor` added; `<html lang="en-GB">` | `app/layout.tsx` |
| Dynamic XML sitemap from all canonical public routes (home, about, projects + 10 case studies, services + 7 service pages, research) with maintained lastModified dates | `app/sitemap.ts` |
| robots.txt allowing all legitimate crawlers, with explicit groups for Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User and Applebot; disallows `/prep`, `/prep.html`, `/api/`; sitemap reference | `app/robots.ts` |
| Custom 404 page (branded, noindex, links back into the site) | `app/not-found.tsx` |
| Project pages converted from client-rendered to **SSG server components**: `generateStaticParams`, `dynamicParams = false`, per-project `generateMetadata` (unique title, description, canonical, OG/Twitter with project image), real `notFound()` so unknown slugs return HTTP 404 | `app/projects/[slug]/page.tsx` |
| Interactive project UI preserved in a client component receiving the project as a prop (carousel, hover states untouched); visible breadcrumb added; carousel buttons given aria-labels | `components/project-detail.tsx` |
| `/projects` index page: server-rendered, grouped by status, unique metadata, breadcrumbs | `app/projects/page.tsx` |
| llms.txt: accurate introduction, specialisms, key pages, projects, profiles, contact. Treated as supplementary, not a ranking mechanism | `public/llms.txt` |

### Entity and structured data (JSON-LD)

| Entity | Where | Notes |
|---|---|---|
| `Person` (`#dean`): Dean Ball, alternateName DeanDev10/Dev10, jobTitle, GB address, knowsAbout across all disciplines, sameAs → X, GitHub, YouTube, TikTok, Instagram | `app/layout.tsx` (site-wide) | Stable `@id` anchors for cross-references |
| `Organization` (`#dev10-studios`): Dev10 Studios, founder → `#dean` | `app/layout.tsx` | Visible mention lives on `/about` so data agrees with content |
| `WebSite` (`#website`), publisher → `#dean`, `inLanguage: en-GB` | `app/layout.tsx` | |
| `ProfilePage` + BreadcrumbList | `app/about/page.tsx` | |
| `SoftwareApplication` + `WebPage` + `BreadcrumbList` per project, author → `#dean` | `app/projects/[slug]/page.tsx` | Fields restricted to what the visible page states |
| `WebPage` + `BreadcrumbList` on services, research, projects index | respective pages | |

### New pages (content grounded in verified facts)

- `/about`: identity, military-aircraft-to-software story, solo scaling record, team leadership,
  recognition, research, teaching, how to work with Dean.
- `/services` + 7 service pages (product-engineering, full-stack-development,
  mobile-app-development, mvp-development, ai-engineering, software-architecture,
  blockchain-development), each with unique metadata, Dean's voice, deliverables,
  **proof links to real projects**, stack and a contact CTA. Data-driven via `lib/services-data.ts`.
- `/research`: Nocturne Privacy positioned as a specialist research project within the broader
  identity; links to nocturneprivacy.xyz and research.nocturneprivacy.xyz; research areas;
  explicit statement of how findings are classified (experimental vs validated).

### Internal linking and navigation

- Homepage nav now links ABOUT, SERVICES, RESEARCH (plus existing in-page anchors).
- Homepage projects section links to the `/projects` index.
- Services ↔ projects cross-links; about → services/research/projects; breadcrumbs everywhere
  off-homepage. Nocturne project → nocturneprivacy.xyz (new `liveUrl`), and its overview now
  distinguishes the historical wallet from current tooling/research work.

### Performance

- Hero image source compressed **23.4MB → 618KB** (7008px → 1800px wide; it displays at 680px,
  so still 2.6x retina headroom; visually identical). LCP `priority` + `sizes` added.
- All other images already served via `next/image`.
- Measured: production build generates 28 static pages; no new client JS added by this work
  (new pages are server components).

### Validation

- `scripts/seo-check.mjs` (`npm run seo-check`): crawls the sitemap of a running instance and
  fails on missing/duplicate titles or descriptions, missing/incorrect canonicals, missing
  OG/Twitter tags, unexpected noindex, invalid JSON-LD, missing h1, images without alt,
  soft 404s, missing robots/sitemap/llms.txt, and `/prep` exposure.
- **Result against this build: 22/22 pages pass, 0 failures, 0 warnings.** Soft-404 bug
  confirmed fixed (unknown slugs now return HTTP 404). `/prep` still returns 401.

## Technical decisions

1. **Canonical domain = `https://www.deandev10.info`** (matches existing Vercel redirect;
   apex 307s to www). No in-app redirects needed.
2. **No AI-training crawlers blocked.** The site previously had no robots.txt, so everything
   was already crawlable, including training bots (GPTBot, ClaudeBot etc.). I preserved that
   status quo rather than inventing a preference. **Decision needed from Dean:** block
   training crawlers while keeping AI *search* crawlers? One-line change in `app/robots.ts`.
3. **Articles system deferred, not skipped.** Building the publishing pipeline with zero real
   articles would create an empty indexable section. The system design and templates are in
   CONTENT_AND_AUTHORITY_ROADMAP.md; it ships with the first real article.
4. **`/ventures` already existed upstream** (built since the August baseline, with its own
   metadata, canonicals and OG image on the www domain). Added `/ventures` and
   `/ventures/apply` to the sitemap; homepage nav keeps the Ventures tab; /about links to it.
5. **OG images reuse existing assets** (project previews, `dean.png`): the brief forbids
   creating new branding assets without approval. A proper 1200x630 OG template is roadmapped.
6. `dynamicParams = false` on project and service routes: unknown slugs 404 at the router,
   closing the soft-404 class permanently.

## Before / after

| Measure | Before | After |
|---|---|---|
| Unique page titles | 1 shared across all pages | 22 unique (validated) |
| Sitemap / robots / llms.txt | none | all present |
| Canonicals | none | self-referencing on every indexable page |
| Structured data | none | Person, Organization, WebSite, ProfilePage, SoftwareApplication, WebPage, BreadcrumbList |
| Unknown project slug | HTTP 200 soft 404 | HTTP 404 |
| Hero image source | 23.4MB | 618KB |
| Indexable pages | 11 (home + 10 projects, all with identical metadata) | 22 with intent coverage |
| Automated SEO checks | none | `npm run seo-check`, 22/22 passing |

## Remaining external configuration (Dean's accounts; nothing invented)

1. **Google Search Console**: verify the `www.deandev10.info` property (DNS TXT via the domain
   registrar, or add the HTML-meta token to `metadata.verification.google`), then submit
   `https://www.deandev10.info/sitemap.xml`.
2. **Bing Webmaster Tools**: import from Search Console (fastest) or verify directly; submit
   the sitemap. Bing powers Copilot and much of the AI-search ecosystem.
3. **IndexNow**: generate a key in Bing Webmaster Tools; we then drop the key file in
   `public/` and ping on deploy (5-minute change once the key exists).
4. **Analytics**: none installed today. Recommend Vercel Web Analytics or Plausible
   (privacy-conscious, no cookie banner needed). Say the word and I'll wire it in.

## Needs Dean's confirmation (flagged, not invented)

- **Scrolly relaunch**: the brief says to distinguish the original platform from a relaunched
  native free-to-play app. The site still describes Scrolly as sunset in 2026. I need the
  relaunch facts (name, platform, status, link) before touching that case study.
- **Award evidence links**: Solana Mobile hackathon and Superteam UK Builder of the Year are
  stated on /about as recognition (your words), with no "independently verified" claim. Send
  me announcement URLs and I'll add outbound links.
- **Dev10 Studios / Dev10 Ventures**: Studios is referenced on /about and in the entity graph.
  Ventures is live at /ventures (built separately) and now linked from /about and the sitemap.
- **AI-training crawler policy** (decision 2 above).
- **Military background detail** on /about: written deliberately vague (no service branch,
  dates or aircraft named). Expand or trim as you prefer.
