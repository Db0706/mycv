export type Shot = {
  src: string;
  alt: string;
  caption?: string;
  href?: string;
};

export type Gallery = {
  kind: 'browser' | 'phone' | 'page';
  title?: string;
  shots: Shot[];
};

export type Showcase = {
  accent: string;
  hero: Gallery;
  galleries: Gallery[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: 'live' | 'active' | 'in-build' | 'r-and-d' | 'mvp' | 'beta' | 'delivered' | 'sold' | 'sunset' | 'past' | 'archived';
  tagline: string;
  description: string;
  fullDescription: string[];
  image: string;
  images?: string[];
  tech: string[];
  features: string[];
  stats?: {
    label: string;
    value: string;
  }[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  twitterUrl?: string;
  availability?: string;
  showcase?: Showcase;
  extraLinks?: {
    label: string;
    url: string;
  }[];
};

export const projectsData: Project[] = [
  {
    slug: 'network-and-chill',
    title: 'Network & Chill',
    category: 'Mobile · AI · Infrastructure · Client Work',
    status: 'active',
    tagline: 'Mobile apps, a standalone AI model and backend infra for a members club',
    description: 'Lead engineer for N&C Club: rebuilt iOS and Android apps (v2.0.0), a standalone self-hosted AI model, and the backend infrastructure behind it all.',
    fullDescription: [
      'Network & Chill runs N&C Club, a members community for entrepreneurs. I own engineering across their whole product: the mobile apps, the AI, and the backend that powers them.',
      'Mobile: a full v2.0.0 rebuild of the iOS and Android apps. New black-and-gold design system, redesigned community, events, news, perks and jobs, one-year membership tiers (Essential, VIP Lite, VIP Premier) with in-app payments, persistent sign-in, global search, and a long list of crash and stability fixes.',
      'AI: a standalone AI model powering Talia, the club\'s AI assistant. It is self-hosted on infrastructure we control, so member conversations and profile data never go to an outside AI provider. Member matching moved off third-party AI to in-house scoring as the first step.',
      'Backend: the API, auth, payments and data layer behind the apps, being moved onto infrastructure the club owns while keeping every version of the app already on members\' phones working.',
    ],
    image: '',
    tech: [
      'Mobile: React Native, TypeScript, iOS, Android, Redux Toolkit, Stripe, Auth0, OneSignal',
      'AI: Python, FastAPI, open-weight LLMs, self-hosted GPU inference, Docker',
      'Backend: Node.js, serverless functions, MongoDB, Auth0, Stripe',
      'Release: App Store Connect, TestFlight, Google Play',
    ],
    features: [
      'Full v2.0.0 redesign of the iOS and Android apps',
      'Tiered one-year memberships with in-app payments and renewals',
      'Standalone, self-hosted AI model for the Talia assistant',
      'Privacy-first: member data never leaves club-controlled infrastructure',
      'In-house member matching, no third-party AI',
      'Backend migration without breaking older app versions in the wild',
      'Release management across App Store and Google Play',
    ],
  },
  {
    slug: 'slops',
    title: 'SLOPS',
    category: 'Gaming · Web3 · Provably Fair',
    status: 'live',
    tagline: 'Provably fair casino app, built solo and live on the Solana dApp Store',
    description: 'Provably fair casino app, live on the Solana dApp Store and at play.slops.world. Built solo end to end: game mechanics, fairness proofs, wallet integration, and go-to-market.',
    fullDescription: [
      'SLOPS is a provably fair casino app, now finished and live on the Solana dApp Store and on the web at play.slops.world. Built solo from a blank repo with product, engineering, and go-to-market all owned end to end.',
      'Open it and you are playing. Five games are free with no wallet and no sign-up: plinko, crash, dice, slots and hi/lo. Connect a Solana wallet when you want to play in USDC, complete quests for points, or rip packs from the marketplace.',
      'The product is designed around tight engagement loops, monetisation from day one, and a marketing-first launch strategy.',
      'Every game outcome is cryptographically verifiable, so players can independently prove each result is fair. Trust is built into the product rather than promised by it.',
    ],
    image: '/projects/slops/cover.jpg',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Solana', 'Provably Fair (commit-reveal)', 'Wallet Integration'],
    features: [
      'Provably fair game outcomes players can verify themselves',
      'Real-time gameplay and live feeds',
      'Wallet integration and instant settlement',
      'Engagement and retention loops designed in from day one',
      'Monetisation built into the core product',
      'Marketing-first go-to-market',
      'Shipped to the Solana dApp Store and the web',
    ],
    liveUrl: 'https://play.slops.world',
    liveLabel: 'Play it in your browser',
    availability: 'Also on the Solana dApp Store for Solana Mobile phones. 18+.',
    showcase: {
      accent: '#7c3aed',
      hero: {
        kind: 'phone',
        shots: [
          { src: '/projects/slops/slots.webp', alt: 'SLOPS slots game showing cherries and a coin on the reels', caption: 'Slots' },
          { src: '/projects/slops/plinko.webp', alt: 'SLOPS plinko board with a Drop Plinko button', caption: 'Plinko' },
          { src: '/projects/slops/marketplace.webp', alt: 'SLOPS marketplace shown as a vending machine full of packs', caption: 'Pack marketplace' },
        ],
      },
      galleries: [
        {
          kind: 'phone',
          title: 'More from the app',
          shots: [
            { src: '/projects/slops/dice.webp', alt: 'SLOPS dice game with pick, over, under, even and odd bets', caption: 'Dice, with the payout on every bet' },
            { src: '/projects/slops/hilo.webp', alt: 'SLOPS hi/lo card game with a streak multiplier', caption: 'Hi/lo, cash out any time' },
            { src: '/projects/slops/quests.webp', alt: 'SLOPS daily and weekly quests with points', caption: 'Daily and weekly quests' },
          ],
        },
      ],
    },
  },
  {
    slug: 'how-we-met',
    title: 'How We Met',
    category: 'AI · Consumer · E-commerce',
    status: 'live',
    tagline: 'AI-written personalised storybooks about how a couple met',
    description: 'Forever in Pages: answer a few questions, add photos, and get a beautifully designed storybook about how you met. Read it online, download the PDF, send a private gift link, or have it printed as a hardback.',
    fullDescription: [
      'How We Met (Forever in Pages) turns a couple\'s own story into a personalised, professionally designed digital book. Customers answer a short questionnaire, add photos if they like, and get a finished book they can read online, download as a PDF, share with a private gift link, or order as a printed hardback.',
      'The story is written by AI and illustrated with AI-generated artwork, but every draft has to pass a strict quality gate: names, places and numbers must come from the customer\'s own answers, nothing is invented, every passage cites the answers it uses, and the text is measured against the real page fonts so it always fits the layout.',
      'Built end to end as my own product: the question flow with autosave, background generation jobs that survive the visitor leaving, an in-browser book editor and reader, PDF rendering, Stripe checkout with idempotent fulfilment, and an admin metrics dashboard.',
    ],
    image: '/projects/how-we-met/cover.jpg',
    tech: ['Next.js', 'TypeScript', 'Supabase (Postgres, Auth, Storage)', 'Claude API', 'AI Image Generation', 'Stripe', 'React PDF', 'Vitest', 'Playwright', 'Vercel'],
    features: [
      'Personalised story written from the customer\'s own answers',
      'Grounding checks: no invented names, places, facts or quotes',
      'AI illustrations, each reviewed automatically before use',
      'Text measured against real fonts so every page fits',
      'Online reader, PDF download and private gift links',
      'Printed 21 x 21cm hardback editions',
      'In-book editor and photo cropping',
      'Stripe checkout with idempotent fulfilment',
      'Background generation jobs and an admin metrics dashboard',
    ],
    liveUrl: 'https://www.foreverinpages.com',
    liveLabel: 'Visit Forever in Pages',
    extraLinks: [{ label: 'See sample books', url: 'https://www.foreverinpages.com/examples' }],
    showcase: {
      accent: '#a3485b',
      hero: {
        kind: 'browser',
        shots: [{ src: '/projects/how-we-met/story.webp', alt: 'Forever in Pages product page: the story of how you met, made into a book', href: 'https://www.foreverinpages.com/how-we-met' }],
      },
      galleries: [
        {
          kind: 'page',
          title: 'Inside a sample book',
          shots: [
            { src: '/projects/how-we-met/page-cover.webp', alt: 'Sample book cover for a made-up couple, Sophie and Daniel', caption: 'The cover, with both of them on it' },
            { src: '/projects/how-we-met/page-story.webp', alt: 'Sample story page titled Freezing Water, Warm Hand', caption: 'A story page' },
            { src: '/projects/how-we-met/page-picture.webp', alt: 'Illustration of the sample couple in the sea at a cove', caption: 'The memory, illustrated' },
            { src: '/projects/how-we-met/page-road-trip.webp', alt: 'Illustration of the sample couple singing in a car', caption: 'Same characters on every page' },
          ],
        },
        {
          kind: 'browser',
          title: 'The product',
          shots: [
            { src: '/projects/how-we-met/how.webp', alt: 'How it works page listing the five steps from story to finished book', caption: 'Five steps, with a free preview before paying', href: 'https://www.foreverinpages.com/how-it-works' },
            { src: '/projects/how-we-met/hard.webp', alt: 'Hardback books page showing two book covers', caption: 'Digital or printed hardback', href: 'https://www.foreverinpages.com/hardback-books' },
          ],
        },
      ],
    },
  },
  {
    slug: 'split-room',
    title: 'Split Room',
    category: 'Gaming · Multiplayer · Web & Mobile',
    status: 'live',
    tagline: 'Two screens. One way out.',
    description: 'Cooperative two-player escape rooms for people in different places, talking over a call. Each player sees different clues, so you only get out by working together. Web plus iOS and Android.',
    fullDescription: [
      'Split Room is a cooperative two-player escape room game for people in different places, talking over a call. Each player gets their own screen with different clues and equipment, and neither can escape alone.',
      'Five rooms are open now, from a comedy about a wizard who turned himself into a frog to a horror set in an abandoned hotel. They run from around 25 to 55 minutes, easy to hard, and a sixth is on the way. It is free to play during beta.',
      'Built on a cheat-proof architecture: puzzle answers never reach the browser or the database and are validated only on the server. Browsers, phones and tablets all play in the same game, with realtime sync, reconnects, hints, rematches and rate limiting, and an automated test that plays the whole room through before every deploy.',
    ],
    image: '/projects/split-room/cover.jpg',
    tech: [
      'Web: Next.js, TypeScript, Tailwind CSS',
      'Mobile: Expo, React Native, iOS, Android, EAS Update, Sentry',
      'Backend: Supabase (Postgres, Realtime), server-side game engine, Vercel Cron',
    ],
    features: [
      'Two-player co-op with a different screen for each player',
      'Cross-play between web, iOS and Android',
      'Server-only puzzle validation, so answers cannot be cheated',
      'Realtime sync with polling fallback and reconnects',
      'Three-step hints for each player in every chapter',
      'Five rooms open: comedy, romance, mystery, horror and thriller',
      'Full automated playthrough test before every deploy',
    ],
    liveUrl: 'https://split-room-seven.vercel.app/',
    liveLabel: 'Play Split Room free',
    showcase: {
      accent: '#5b3a9e',
      hero: {
        kind: 'browser',
        shots: [{ src: '/projects/split-room/home.webp', alt: 'Split Room home page: two players in two different rooms, separated by a wall', href: 'https://split-room-seven.vercel.app/' }],
      },
      galleries: [
        {
          kind: 'browser',
          title: 'One player sees the room, the other has the map',
          shots: [{ src: '/projects/split-room/demo.webp', alt: 'Playable demo: one player walks a dark hotel corridor while the other reads the floor map', caption: 'The home page demo puts both screens side by side', href: 'https://split-room-seven.vercel.app/' }],
        },
        {
          kind: 'browser',
          title: 'The rooms',
          shots: [
            { src: '/projects/split-room/frog.webp', alt: 'The Wizard Is a Frog room page', caption: 'Comedy: The Wizard Is a Frog', href: 'https://split-room-seven.vercel.app/room/the-wizard-is-a-frog' },
            { src: '/projects/split-room/vault.webp', alt: 'The Vault room page', caption: 'Thriller: The Vault', href: 'https://split-room-seven.vercel.app/room/the-vault' },
            { src: '/projects/split-room/rooms.webp', alt: 'Room picker with genre filters', caption: 'Pick a room by genre', href: 'https://split-room-seven.vercel.app/#rooms' },
            { src: '/projects/split-room/play.webp', alt: 'Start a game or join one with a six-character code', caption: 'Start a game, send your partner the code', href: 'https://split-room-seven.vercel.app/play' },
          ],
        },
      ],
    },
  },
  {
    slug: 'influence-asap',
    title: 'Influence ASAP',
    category: 'Web2 · Marketplace · Client Work',
    status: 'delivered',
    tagline: 'KOL-brand matchmaking platform, built end to end and handed over',
    description: 'Contract build of a matchmaking service connecting KOLs and influencers with brands. Delivered end to end and handed over; now in the client\'s pilot testing.',
    fullDescription: [
      'Influence ASAP is a web2 matchmaking platform connecting brands with KOLs and influencers for sponsored campaigns.',
      'I was the contract engineer on the build, owning the product end to end, from data model and matching logic through to the client-facing dashboards.',
      'The platform streamlines discovery, outreach, and deal flow between brands and creators into a single service.',
      'The build is complete and handed over to the client, who are now running it through pilot testing.',
    ],
    image: '',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Stripe', 'Tailwind CSS'],
    features: [
      'Brand and KOL matchmaking engine',
      'Creator discovery and profile system',
      'Campaign and deal-flow management',
      'Client-facing dashboards and reporting',
      'Payments and invoicing',
      'Full-stack build owned end to end',
    ],
    stats: [
      { label: 'Build', value: 'Complete' },
      { label: 'Stage', value: 'Client pilot' },
    ],
  },
  {
    slug: 'myro-walk',
    title: 'MYRO Dog Walking App',
    category: 'Mobile · iOS · Client Work',
    status: 'sold',
    tagline: 'Uber for dog walking, built for the MYRO community, and sold',
    description: 'On-demand dog walking iOS app for the MYRO meme coin community, with Uber-style matching between owners and walkers. Taken from a one-line brief to beta, then sold.',
    fullDescription: [
      'An iOS app built for the MYRO meme coin community: on-demand dog walking with Uber-style matching between dog owners and nearby walkers.',
      'Owners request a walk, walkers accept, and the app handles live tracking, scheduling, and payment, all wrapped in the MYRO brand.',
      'Taken from a one-line brief ("Uber, but for dog walking") through to beta testing with the community. The app has since been sold.',
    ],
    image: '',
    tech: ['React Native', 'Expo', 'TypeScript', 'iOS', 'Geolocation / Live Tracking', 'Push Notifications', 'Solana'],
    features: [
      'Uber-style matching of owners and walkers',
      'Live GPS walk tracking',
      'Scheduling and on-demand requests',
      'In-app payments',
      'Push notifications for walk updates',
      'Built for the MYRO community and brand',
    ],
    stats: [
      { label: 'Brief', value: 'One line' },
      { label: 'Outcome', value: 'Sold' },
    ],
  },
  {
    slug: 'scrolly',
    title: 'Scrolly',
    category: 'Gaming · Mobile · Solana Seeker',
    status: 'live',
    tagline: 'A feed of quick, free games, back live on the Solana Seeker',
    description: 'Swipeable feed of free arcade and kids games, rebuilt and back live on the Solana Seeker. 40k+ users and 2M+ games played to date.',
    fullDescription: [
      'Scrolly is a feed of quick, free games for the Solana Seeker. Swipe to the next game, keep playing to fill the power bar and raise your multiplier up to x10, then submit your points and climb the weekly leaderboard.',
      'I rebuilt it as a local-first app. Points and profiles are saved on the phone and the games keep working offline, while one small Cloudflare Worker handles batched syncs and cached leaderboards, so running costs stay close to zero. There is no sign-up, no ads and no in-app purchases. Linking a Solana wallet is optional and never moves funds.',
      'The original Scrolly platform was a hackathon winner, with V1 built in 8 weeks as my first deep dive into Next.js and TypeScript. It scaled to 40k+ users with no retention gimmicks, and Scrolly has now passed 2M games played. The platform was backed by a custom AI game engine, tournament systems, payment infrastructure and a B2B developer dashboard.',
    ],
    image: '/projects/scrolly/cover.jpg',
    tech: [
      'App: Next.js, TypeScript, Capacitor, Android, Unity, Solana Mobile Wallet Adapter',
      'Backend: Cloudflare Workers, D1 (SQLite)',
      'Original platform: Next.js, Bun, Hono, PostgreSQL, Redis, BullMQ, Socket.io, Python, Firebase, AWS S3, Solana, Arbitrum',
    ],
    features: [
      'Swipeable feed with Casual and Kids tabs',
      'Local-first: plays offline, progress saved on the phone',
      'Power bar with a score multiplier up to x10',
      'Weekly and all-time leaderboards with server-side score limits',
      'No sign-up, no ads, no in-app purchases',
      'Recovery code to move a profile to a new phone',
      'Optional Solana wallet link for a verified badge',
      'Batched syncs and cached reads to keep hosting costs near zero',
    ],
    stats: [
      { label: 'Users', value: '40k+' },
      { label: 'Games played', value: '2M+' },
    ],
    liveUrl: 'https://scrolly.deandev10.info',
    liveLabel: 'Visit Scrolly',
    availability: 'Live on the Solana dApp Store for Solana Seeker. Free to play.',
    showcase: {
      accent: '#b021e0',
      hero: {
        kind: 'phone',
        shots: [
          { src: '/projects/scrolly/crossy.webp', alt: 'Scrolly road-crossing arcade game with a x6 multiplier', caption: 'Quick arcade games' },
          { src: '/projects/scrolly/asteroids.webp', alt: 'Scrolly asteroids game in the Casual feed', caption: 'Swipe, play, repeat' },
          { src: '/projects/scrolly/kids.webp', alt: 'Scrolly animal matching game in the Kids feed', caption: 'Gentle games for kids' },
        ],
      },
      galleries: [],
    },
  },
  {
    slug: 'trader-native-os',
    title: 'Trader-Native Mobile OS',
    category: 'Mobile OS · Web3 · Infrastructure',
    status: 'past',
    tagline: 'Led the team building a trader-native Android OS (PumpOne)',
    description: 'Led the development team building a custom Android OS for Web3 traders on native hardware, under the PumpOne brand. Engagement wrapped in 2026 to focus on shipping my own products.',
    fullDescription: [
      'I led the development team building a trader-native Android operating system designed from the ground up for Web3 trading on native hardware, operating under the PumpOne brand.',
      'Custom OS architecture optimized for real-time trading, portfolio management, and blockchain interactions, from AOSP and kernel work up to a custom launcher and trading UI framework.',
      'In 2026 I wrapped up my engagement with the project to focus full-time on shipping my own products.',
    ],
    image: '',
    images: [
      '/trader-os-screenshots/IMG_5952.png',
      '/trader-os-screenshots/IMG_5953.png',
    ],
    tech: [
      'OS Layer: AOSP, Linux Kernel, BSP Integration, Device Drivers, HAL (Hardware Abstraction Layer)',
      'System Services: SystemServer, Binder IPC, SELinux, Init Scripts, Native Daemons',
      'Framework: Android Framework (Java/Kotlin), System UI, Window Manager, Activity Manager',
      'Native Layer: C/C++, JNI, NDK, Bionic libc, Native Libraries',
      'Build System: Soong, Make, Blueprint, Custom Build Scripts',
      'Apps Layer: React Native, TypeScript, Kotlin, Custom Launcher, Trading UI Framework',
      'Web3 Integration: Solana SDK, Web3.js, Wallet Core, Hardware Security Module',
      'Tools: ADB, Fastboot, Repo, Git, QEMU, Custom Debugging Tools',
    ],
    features: [
      'Custom Android OS built for traders',
      'Hardware-level trading optimizations',
      'Native blockchain integration',
      'Real-time portfolio management',
      'Custom launcher and UI framework',
      'Secure wallet integration',
      'Performance-optimized for trading apps',
      'Team leadership and architecture',
    ],
  },
  {
    slug: 'tg-line-bots',
    title: 'TG/Line Automation Bots',
    category: 'Automation · Web2',
    status: 'active',
    tagline: 'Business automation for web2 clients',
    description: 'TG/Line bots automating business operations for web2 clients. Payment processing, customer support, and custom workflows.',
    fullDescription: [
      'Enterprise-grade Telegram and Line messaging bots built to automate complex business operations for web2 clients.',
      'Handles payment processing, customer support automation, and custom workflow orchestration at scale.',
      'Built with reliability and security as core principles, serving multiple business clients with 24/7 uptime.',
    ],
    image: '',
    tech: ['Node.js', 'TypeScript', 'Telegram Bot API', 'Line Messaging API', 'PostgreSQL', 'Redis', 'Stripe'],
    features: [
      'Automated payment processing and invoicing',
      'AI-powered customer support responses',
      'Custom workflow automation',
      'Multi-language support',
      'Real-time notification systems',
      'Analytics and reporting dashboards',
      'Secure data handling and encryption',
      'Scalable architecture for high volume',
    ],
  },
  {
    slug: 'litmus',
    title: 'Litmus',
    category: 'AI · Security · SaaS',
    status: 'live',
    tagline: 'Full-stack AI pre-audit for apps and dApps',
    description: 'AI pre-audit tool for smart contracts, with database and payment-flow audits coming soon. One clear verdict before you ship: Ready, Testnet only, or Not ready.',
    fullDescription: [
      'Litmus is an AI pre-audit platform for modern apps and dApps, built to cover the whole stack from one tool. Smart contract audits (Solidity, Solana, Move) are live today, with database and Stripe payment-flow audits coming soon.',
      'Every finding is cross-checked by two independent AI engines across three passes (critical bugs, logic flaws, and attack vectors), then reconciled into a single verdict: Ready, Testnet only, or Not ready.',
      'Teams connect a repo or upload files and get a founder-readable PDF report in minutes, with severity scores, exploit scenarios, and a prioritized fix plan. A second opinion before you ship, not a replacement for a formal audit.',
    ],
    image: '/projects/litmus/cover.jpg',
    tech: ['Python', 'TypeScript', 'Next.js', 'AI Engines (Claude / OpenAI)', 'Solidity', 'Rust', 'PostgreSQL', 'Stripe', 'AWS'],
    features: [
      'Findings cross-checked by two independent AI engines',
      'Three review passes: critical bugs, logic flaws, attack vectors',
      'One clear verdict: Ready, Testnet only, or Not ready',
      'Smart contracts across Solidity, Solana, and Move',
      'Database and payment-flow audits coming soon',
      'Founder-readable PDF reports with prioritized fix plans',
      'Transparent, explainable 0-100 scoring',
      'GitHub repo import or direct file upload',
    ],
    liveUrl: 'https://www.litmusaudit.xyz/',
    liveLabel: 'Visit Litmus',
    showcase: {
      accent: '#3b5bff',
      hero: {
        kind: 'browser',
        shots: [{ src: '/projects/litmus/home.webp', alt: 'Litmus home page: pre-audit your whole stack before you ship', href: 'https://www.litmusaudit.xyz/' }],
      },
      galleries: [
        {
          kind: 'browser',
          title: 'Priced by the code in scope',
          shots: [{ src: '/projects/litmus/price.webp', alt: 'Litmus pricing page explaining dual-AI audits priced by lines of code', caption: 'You pay for the lines audited, not the whole repo', href: 'https://www.litmusaudit.xyz/pricing' }],
        },
      ],
    },
  },
  {
    slug: 'ai-game-engine',
    title: 'AI Game Engine',
    category: 'AI · Gaming',
    status: 'sunset',
    tagline: 'Custom AI game engine built for the original Scrolly platform',
    description: 'Custom AI game engine enabling rapid game creation, deployment, and publishing infrastructure with 3rd party client integrations. Sunset with the original platform in 2026.',
    fullDescription: [
      'Custom-built AI game engine created to power the original Scrolly platform, with integrations for 3rd party clients.',
      'Enabled rapid game creation through AI-driven generation, automated deployment pipelines, and complete publishing infrastructure.',
      'Designed for scalability and flexibility, supporting multiple game types and integration patterns. Sunset with the original platform in 2026.',
    ],
    image: '',
    tech: ['TypeScript', 'Node.js', 'WebGL', 'Canvas API', 'PostgreSQL', 'Redis', 'AWS', 'Docker'],
    features: [
      'AI-driven game generation',
      'Real-time multiplayer support',
      'Automated deployment pipelines',
      '3rd party client SDK',
      'Custom game logic scripting',
      'Asset management system',
      'Performance optimization tools',
      'Analytics and metrics tracking',
    ],
  },
  {
    slug: 'avax-ecosystem',
    title: 'Avax Ecosystem Infrastructure',
    category: 'Web3 · Infrastructure',
    status: 'archived',
    tagline: 'Full-stack ecosystem accelerator for Avalanche',
    description: 'Tracking builder scores, funding pipelines, chain support coordination, and bilateral accountability metrics. Ops platform connecting developers with resources.',
    fullDescription: [
      'Comprehensive ecosystem infrastructure platform built for the Avalanche blockchain community.',
      'Tracks builder scores, manages funding pipelines, coordinates chain support, and measures bilateral accountability across the ecosystem.',
      'Serves as an operations platform connecting developers with resources, grants, and support to accelerate ecosystem growth.',
    ],
    image: '/avax-ecosystem-screenshots/3.jpg',
    images: [
      '/avax-ecosystem-screenshots/1.png',
      '/avax-ecosystem-screenshots/2.png',
      '/avax-ecosystem-screenshots/3.jpg',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'GraphQL', 'Avalanche SDK', 'AWS', 'Docker'],
    features: [
      'Builder reputation and scoring system',
      'Funding pipeline management',
      'Chain support coordination tools',
      'Accountability metrics tracking',
      'Developer resource hub',
      'Grant application system',
      'Community collaboration features',
      'Analytics and insights dashboard',
    ],
  },
  {
    slug: 'nocturne',
    title: 'Nocturne',
    category: 'Privacy · Protocol R&D · Solana',
    status: 'r-and-d',
    tagline: 'Protocol-level privacy infrastructure R&D on Solana',
    description: 'Protocol-level R&D into privacy infrastructure on Solana: private account retrieval, client-side ZK proofs, and account-state verification that anyone can check independently, without trusted intermediaries.',
    fullDescription: [
      'Nocturne is my protocol-level research into privacy infrastructure on Solana. The goal is privacy that anyone can verify independently, without adding new trusted intermediaries.',
      'Nocturne can now privately retrieve account data together with its cryptographic authentication witness in a single query, and generate client-side zero-knowledge proofs of sufficient funds without revealing the account, its balance, or the threshold being proved to the verifier.',
      'On the verification side, it can detect account-state manipulation that would pass an isolated LtHash consistency check, by adding a positional authentication mechanism, and it can verify account-state changes without the verifier having to rebuild the whole account-state tree.',
    ],
    image: '/projects/nocturne/cover.jpg',
    liveUrl: 'https://research.nocturneprivacy.xyz',
    liveLabel: 'Visit Research Site',
    extraLinks: [{ label: 'nocturneprivacy.xyz', url: 'https://www.nocturneprivacy.xyz' }],
    showcase: {
      accent: '#7c3aed',
      hero: {
        kind: 'browser',
        shots: [{ src: '/projects/nocturne/obs.webp', alt: 'Nocturne Observatory: a terrain map of privacy research directions on Solana', href: 'https://research.nocturneprivacy.xyz' }],
      },
      galleries: [
        {
          kind: 'browser',
          title: 'Research in the open',
          shots: [
            { src: '/projects/nocturne/rounds.webp', alt: 'List of numbered Nocturne research rounds with results and dates', caption: 'Numbered rounds with findings, failures and corrections', href: 'https://research.nocturneprivacy.xyz/rounds/' },
            { src: '/projects/nocturne/home.webp', alt: 'Nocturne home page: advancing privacy from the chain up', caption: 'The main Nocturne site', href: 'https://www.nocturneprivacy.xyz' },
          ],
        },
      ],
    },
    tech: ['Solana', 'Rust', 'Zero-Knowledge Proofs', 'Private Information Retrieval', 'LtHash', 'Merkle Authentication', 'Applied Cryptography'],
    features: [
      'Private retrieval of account data and its authentication witness in one query',
      'Client-side ZK proofs of sufficient funds, hiding identity, balance and threshold',
      'Positional authentication that catches manipulation an isolated LtHash check misses',
      'Account-state change verification without rebuilding the full state tree',
      'Independently verifiable privacy with no extra trusted intermediaries',
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projectsData.map((project) => project.slug);
}
