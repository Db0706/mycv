# Content & Authority Roadmap: www.deandev10.info

How search intent maps to pages today, what content to publish next, and a 90-day plan.
Keywords below are research targets grounded in real capabilities, not guaranteed volume.

## Search-intent → page map (live today)

| Intent cluster | Example queries | Page |
|---|---|---|
| Hire a product engineer | product engineer UK, freelance product engineer, technical founder UK, product architecture consultant | `/services/product-engineering` |
| Hire full-stack | full-stack developer UK, SaaS application development, software development consultant | `/services/full-stack-development` |
| Hire mobile | React Native developer UK, freelance mobile app developer, iOS and Android app developer | `/services/mobile-app-development` |
| Startup / MVP | MVP developer UK, rapid MVP development, technical co-founder, software development for founders | `/services/mvp-development` |
| AI build | AI infrastructure engineer, self-hosted AI development, AI agent development, AI-native software engineer | `/services/ai-engineering` |
| Architecture | systems engineering, backend infrastructure development, AI systems architecture | `/services/software-architecture` |
| Web3 build | blockchain infrastructure development, Solana development, SDK development | `/services/blockchain-development` |
| Venture partnership | app development venture partnership, technical co-founder with equity | `/ventures` |
| Who is Dean Ball / DeanDev10 | dean ball developer, deandev10, dev10 studios | `/`, `/about` (entity graph) |
| Research | private information retrieval, zero-knowledge proof development, privacy infrastructure research | `/research` + Nocturne sites |
| Specific projects | litmus audit, scrolly, nocturne privacy | `/projects/[slug]` |

Rule: one page per intent cluster. Do not spawn near-duplicate pages per keyword variant;
strengthen the mapped page instead.

## Articles: system plan (build with the first real article)

- MDX via `@next/mdx`, content in `content/articles/*.mdx` with frontmatter
  (title, description, date, updated, tags, relatedProjects).
- Routes `/articles` + `/articles/[slug]`, Article/TechArticle JSON-LD, author → `#dean`,
  automatic sitemap inclusion, RSS at `/feed.xml`, syntax highlighting (shiki), related links.
- Nothing publishes until a real article exists. No fabricated content, ever.

### Editorial backlog (each one maps to a proven experience)

1. "0 to 40k users on a £1,000 marketing budget: what actually worked" → mvp/product pages
2. "I built a V1 in 8 weeks. Here's the architecture that survived the growth" → architecture
3. "Shipping features into a live product without breaking it" → product engineering
4. "Two AI engines that check each other: how Litmus audits code" → ai-engineering
5. "What building an Android OS taught me about system boundaries" → architecture
6. "Provably fair, explained for product people (commit-reveal in practice)" → blockchain
7. "Self-hosting AI models: when it's worth it and when it isn't" → ai-engineering
8. "The one-line brief: how 'Uber for dog walking' became a real app" → mvp/mobile
9. "Private information retrieval, in plain English" → research (cross-post summary, full on Nocturne)
10. "From aircraft maintenance to software: what transfers" → about/authority

Cadence that compounds: one article a month beats four in week one and silence after.
Each article: 1 internal link to a service page, 1 to a project, 1 outbound authoritative link.

## Case-study upgrades (need Dean's input)

- **Scrolly**: split historical platform vs relaunched native free-to-play app once facts are
  provided (name, store links, status, metrics). Two clearly-dated sections on one page.
- **Nocturne**: expand with the wallet → tooling → protocol-research timeline; link specific
  publications on research.nocturneprivacy.xyz with dates and finding-type labels.
- **Litmus**: add measurable outcomes when shareable (audits run, verdict distribution).
- All case studies: add "My role", "Engineering decisions" and "Current status" sections
  to `lib/projects-data.ts` as optional fields (10-minute schema change when content is ready).

## External authority (recommendations only; no external accounts modified)

1. **Profile consistency pass** (highest value, one hour): GitHub, X, YouTube, TikTok,
   Instagram, LinkedIn (if any), Superteam profile → same name ("Dean Ball · DeanDev10"),
   same one-liner, and all pointing at https://www.deandev10.info. The entity graph's
   `sameAs` already lists these; the profiles should link back.
2. **GitHub**: pin raydium-quickstart and any public repos; profile README with the
   positioning line and site link. Public code is the strongest DevRel/engineering signal.
3. **Award sources**: get the Superteam UK and Solana Mobile announcements linked from /about.
4. **Nocturne cross-linking**: nocturneprivacy.xyz should link "Built by Dean Ball (DeanDev10)"
   → www.deandev10.info/research; research posts carry author attribution.
5. **Guest/ecosystem content**: Superteam UK write-ups, Solana ecosystem newsletters, podcast
   appearances → each yields a real backlink and an AI-citable mention.
6. **YouTube descriptions**: every video links the site; long-form videos get a matching
   article (VideoObject schema once embedded).

## 90-day roadmap

**Days 1-14 (now):** deploy this work; verify Search Console + Bing; submit sitemap;
IndexNow key; profile consistency pass; send award links + Scrolly relaunch facts.

**Days 15-45:** articles system + first two articles (1 and 4 from the backlog); custom
1200x630 OG image template (needs branding approval); case-study field upgrades; Nocturne
research timeline; analytics review of first queries appearing in Search Console.

**Days 46-90:** two more articles (2 and 9); outreach for two
external mentions; review Search Console queries and double down on whichever service page
is earning impressions; Core Web Vitals field-data check in Search Console.
