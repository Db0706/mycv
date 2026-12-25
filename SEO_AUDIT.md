# SEO Audit: www.deandev10.info

Audit date: 25 December 2026. Baseline taken against the live production site and the
repository at commit `1623865`.

## How the baseline was gathered

- Live HTTP checks against both domain variants (`deandev10.info`, `www.deandev10.info`)
- Live checks for `/robots.txt`, `/sitemap.xml`, `/llms.txt`
- Live page-title check on a project page (`/projects/litmus`)
- Full repository inspection: routes, components, metadata, rendering strategy, data modules

## Confirmed issues (with evidence)

| # | Issue | Evidence | Severity |
|---|---|---|---|
| 1 | One shared title/description for every page | Live `/projects/litmus` served `<title>Dean Ball - Product Engineer</title>`; the only metadata export in the codebase was in `app/layout.tsx` | Critical |
| 2 | No sitemap | `/sitemap.xml` returned 404 on www (307 on apex) | Critical |
| 3 | No robots.txt | `/robots.txt` returned 404 on www | Critical |
| 4 | Soft 404s on unknown project slugs | `app/projects/[slug]/page.tsx` was a client component rendering a "404" UI with HTTP 200; no `notFound()` call | Critical |
| 5 | No canonical URLs anywhere | No `alternates.canonical` in the codebase | High |
| 6 | No structured data (JSON-LD) of any kind | Repository grep: zero `ld+json` occurrences | High |
| 7 | No Open Graph or Twitter Card metadata | No `openGraph`/`twitter` fields in metadata | High |
| 8 | Project pages client-rendered via `useParams` | `'use client'` + `getProjectBySlug(slug)` at runtime; no `generateStaticParams`, no per-page metadata possible | High |
| 9 | No `/projects` index page | Projects only reachable from homepage cards | Medium |
| 10 | 23.4MB hero image source (7008x4672) | `public/zebu-day1-080.JPEG`; Next optimises served variants but origin fetch and optimisation cost were severe; no `priority` on the LCP image | High (performance) |
| 11 | Deprecated `viewport` key inside `metadata` export | Next dev overlay warning ("1 Issue") since the original build | Low |
| 12 | No About, Services or Research pages | Site had a single page plus project details | High (discoverability of intent keywords) |
| 13 | No llms.txt | 404 | Low (supplementary) |
| 14 | Homepage `<html lang="en">` with UK-English content | `layout.tsx` | Low |
| 15 | No breadcrumbs, no BreadcrumbList data | — | Low |
| 16 | No automated SEO regression checks | — | Medium (process) |

## Existing strengths (preserved)

- Canonical domain already enforced at the platform level: apex 307-redirects to
  `https://www.deandev10.info` with HSTS. No action needed in-app.
- Client components in the App Router are still server-rendered to HTML, so the homepage
  content was already readable without JavaScript (confirmed by curl). The problem was
  metadata and architecture, not invisible content.
- `/prep` (private interview-prep page) was already password-gated by middleware with
  `X-Robots-Tag: noindex` and an in-page robots meta. Left untouched.
- Strong, distinctive copy and visual identity; real projects with real metrics.
- `next/font` already used for font loading (no font CLS issue).
- Images rendered through `next/image` (automatic responsive variants, lazy loading).

## Prioritised recommendations

1. **Critical, done in this pass:** per-page metadata, sitemap, robots, canonicals, real 404s,
   SSG project pages, structured data, OG/Twitter cards, hero image compression.
2. **High, done in this pass:** `/about`, `/services/*`, `/research`, `/projects` index,
   entity graph (Person/Organization/WebSite), llms.txt, internal linking, validation script.
3. **Next (needs Dean's input or content):** articles/publishing system with real articles,
   `/ventures`, Scrolly relaunch case-study split, Nocturne research detail, award source links,
   Search Console/Bing/IndexNow setup, custom 1200x630 OG images.
   See CONTENT_AND_AUTHORITY_ROADMAP.md.
