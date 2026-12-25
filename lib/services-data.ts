export type Service = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  oneLiner: string;
  body: string[];
  deliverables: string[];
  proof: { slug: string; label: string; note: string }[];
  stack: string[];
};

export const servicesData: Service[] = [
  {
    slug: 'product-engineering',
    title: 'Product Engineering',
    metaTitle: 'Product Engineer for Hire (UK)',
    metaDescription:
      'UK-based product engineer who takes products from idea to launch and keeps shipping into them. Full-stack, mobile, AI and infrastructure, delivered end to end.',
    oneLiner: 'End-to-end ownership: from a one-line idea to a shipped, scaling product.',
    body: [
      "A product engineer is not just a developer. I take responsibility for the outcome, not just the code: scoping, architecture, build, launch and iteration. Tell me what your business looks like when it's successful, and I'll make sure your product gets you there.",
      'I work with any brief: a detailed feature list, a rough idea, or nothing but a goal. I fill the gaps and keep moving. The last platform I built this way went from blank repo to launched V1 in 8 weeks and scaled to 40k+ users with me as the only engineer.',
    ],
    deliverables: [
      'Product scoping and architecture from whatever brief exists',
      'Working software shipped in sprints, not quarters',
      'Feature building inside live products without breaking them',
      'Monetisation and go-to-market built into the product, not bolted on',
    ],
    proof: [
      { slug: 'scrolly', label: 'Scrolly', note: '0 to 40k+ users and 1.7M+ games played, solo' },
      { slug: 'slops', label: 'SLOPS', note: 'built solo from a blank repo, live on the Solana dApp Store' },
      { slug: 'litmus', label: 'Litmus', note: 'AI pre-audit platform, live in production' },
      { slug: 'how-we-met', label: 'How We Met', note: 'AI storybook product, live at foreverinpages.com' },
    ],
    stack: ['TypeScript', 'Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    slug: 'full-stack-development',
    title: 'Full-Stack Development',
    metaTitle: 'Full-Stack Developer (UK)',
    metaDescription:
      'Freelance full-stack developer building web platforms, B2B dashboards and APIs with Next.js, TypeScript, Node.js and PostgreSQL. Clean, working code, shipped fast.',
    oneLiner: 'Web platforms, dashboards and APIs, built end to end.',
    body: [
      'I build complete web applications: frontend, backend, database, auth, payments and deployment. One person, the whole stack, no hand-offs between teams that have never met.',
      'That includes the unglamorous parts that make products actually work: payment processing, real-time features, queues, caching and the database schema that will not fall over when usage grows.',
    ],
    deliverables: [
      'Full web applications from design to deployment',
      'B2B dashboards and internal tools',
      'REST and GraphQL APIs, WebSockets, payment integration',
      'Upgrades and cleanup inside existing codebases already serving users',
    ],
    proof: [
      { slug: 'scrolly', label: 'Scrolly', note: 'full platform with B2B developer dashboard' },
      { slug: 'litmus', label: 'Litmus', note: 'full-stack AI SaaS, live' },
      { slug: 'influence-asap', label: 'Influence ASAP', note: 'marketplace platform delivered end to end, now in client pilot' },
      { slug: 'split-room', label: 'Split Room', note: 'realtime two-player game across web, iOS and Android, live' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe'],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    metaTitle: 'Mobile App Developer: iOS & React Native (UK)',
    metaDescription:
      'Freelance mobile app developer building iOS and Android apps with React Native and Expo: from first commit to App Store, TestFlight beta and beyond.',
    oneLiner: 'iOS and Android apps from first commit to the App Store.',
    body: [
      'I build native mobile apps with React Native and Expo, and I handle the whole journey: app architecture, push notifications, live location, payments, App Store and Play Store submission, and beta programmes on TestFlight.',
      'Mobile is where half-finished products go to die. Mine ship: I rebuilt a members club\u2019s iOS and Android apps end to end (v2.0.0, live in both stores), took an on-demand dog-walking app from a one-line brief to beta before it was sold, and shipped a two-player game that cross-plays between web, iOS and Android.',
    ],
    deliverables: [
      'iOS and Android apps with React Native and Expo',
      'Push notifications, live GPS tracking, in-app payments',
      'App Store and Play Store submission and beta management',
      'Hardware-backed security and biometric auth where it matters',
    ],
    proof: [
      { slug: 'network-and-chill', label: 'Network & Chill', note: 'full v2.0.0 rebuild of a members club\u2019s iOS and Android apps' },
      { slug: 'myro-walk', label: 'MYRO Dog Walking App', note: 'one-line brief to beta, then sold' },
      { slug: 'split-room', label: 'Split Room', note: 'cross-play game on web, iOS and Android, live' },
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Swift', 'iOS', 'Android'],
  },
  {
    slug: 'mvp-development',
    title: 'MVP Development',
    metaTitle: 'Rapid MVP Development (UK)',
    metaDescription:
      'Rapid MVP development for founders and startups: a working product in weeks, built by one engineer who has taken his own products from idea to 40k+ users.',
    oneLiner: 'A working product in weeks, built like it has to survive success.',
    body: [
      "Founders don't need a 40-page spec and a six-month plan. They need something real in front of users fast, built well enough that success doesn't force a rewrite. That's the job here: idea to shipped MVP in weeks.",
      "You don't need to manage me, check in on me, or explain the why three times. Give me the end goal and whatever information exists. I've done this for my own products, which is the harshest possible training: my own money, my own deadline, V1 in 8 weeks.",
    ],
    deliverables: [
      'Scoped, shippable MVP from any starting brief',
      'Architecture that scales past the MVP without a rewrite',
      'Launch support: hosting, analytics, store submission',
      'Honest advice on what not to build yet',
    ],
    proof: [
      { slug: 'scrolly', label: 'Scrolly', note: 'V1 in 8 weeks, then scaled to 40k+ users' },
      { slug: 'slops', label: 'SLOPS', note: 'blank repo to live on the Solana dApp Store, solo' },
      { slug: 'myro-walk', label: 'MYRO Dog Walking App', note: 'a one-line brief to beta, then sold' },
    ],
    stack: ['Next.js', 'React Native', 'TypeScript', 'PostgreSQL', 'Vercel'],
  },
  {
    slug: 'ai-engineering',
    title: 'AI Engineering',
    metaTitle: 'AI Engineer: Applications, Agents & Infrastructure (UK)',
    metaDescription:
      'AI application and infrastructure engineering: LLM-powered products, agent workflows, MCP, self-hosted models and AI developer tooling, running in production.',
    oneLiner: 'LLM products, agents and AI infrastructure that run in production, not demos.',
    body: [
      'I build AI into products that ship: LLM-powered applications, agent workflows, retrieval pipelines and the infrastructure underneath them, including self-hosted models where data cannot leave your environment.',
      'This is not speculative for me. Litmus runs two independent AI engines that cross-check each other in production. For a members club I built a standalone, self-hosted AI model so member data never leaves infrastructure the club controls. And How We Met generates AI-written books behind a strict grounding gate: nothing invented, every passage traceable to the customer\u2019s own answers.',
    ],
    deliverables: [
      'LLM-powered product features and standalone AI products',
      'Agent workflows, tool use and MCP integrations',
      'Self-hosted AI model deployment and infrastructure',
      'AI developer tooling and evaluation pipelines',
    ],
    proof: [
      { slug: 'litmus', label: 'Litmus', note: 'two-engine AI audit platform, live' },
      { slug: 'network-and-chill', label: 'Network & Chill', note: 'standalone self-hosted AI model for a members club' },
      { slug: 'how-we-met', label: 'How We Met', note: 'grounded AI story generation, live product' },
      { slug: 'ai-game-engine', label: 'AI Game Engine', note: 'AI-driven generation pipelines powering 1.7M+ games' },
    ],
    stack: ['Claude API', 'OpenAI API', 'MCP', 'Agent workflows', 'Python', 'TypeScript'],
  },
  {
    slug: 'software-architecture',
    title: 'Software Architecture',
    metaTitle: 'Software & Product Architecture Consulting (UK)',
    metaDescription:
      'Software architecture done correctly from day one: system design, backend architecture, scaling reviews and cleanup of existing codebases, from an engineer who builds what he designs.',
    oneLiner: 'Systems designed correctly from day one, so scaling is boring instead of a rewrite.',
    body: [
      'Most architecture problems are decisions nobody made on purpose. I design systems deliberately: data models, service boundaries, queues, caching, auth and infrastructure that match where the product is actually going.',
      'I also work the other direction: dropping into an existing codebase that grew organically, untangling it, and leaving it in a state the next engineer can build on. I have architected everything from multi-app platforms to a custom Android OS, and I teach junior developers what correct infrastructure looks like in my content.',
    ],
    deliverables: [
      'System and data architecture for new products',
      'Architecture reviews of existing systems, with a prioritised fix plan',
      'Scaling work: queues, caching, database performance',
      'Technical leadership and mentoring for existing teams',
    ],
    proof: [
      { slug: 'trader-native-os', label: 'Trader-Native Mobile OS', note: 'led the team, AOSP and kernel to launcher' },
      { slug: 'scrolly', label: 'Scrolly', note: 'multi-app platform architecture serving 40k+ users' },
    ],
    stack: ['System design', 'PostgreSQL', 'Redis', 'Queues', 'AWS / GCP', 'Docker'],
  },
  {
    slug: 'blockchain-development',
    title: 'Blockchain Development',
    metaTitle: 'Blockchain & Solana Developer (UK)',
    metaDescription:
      'Blockchain infrastructure development: Solana and EVM integration, wallets, trading systems, provably fair mechanics and applied cryptography, built by a product engineer.',
    oneLiner: 'Wallets, trading systems and on-chain integration, built product-first.',
    body: [
      'I build blockchain products the same way I build everything else: as products first. Wallet integration, swaps and trading systems, provably fair mechanics, token-gated features and the backend infrastructure that keeps them reliable.',
      'The portfolio runs deep here: provably fair gaming on Solana, MEV and trading bots, a trader-native Android OS, ZK cryptography in an iOS wallet, and privacy research through Nocturne. But blockchain is one capability among many, which is exactly what you want from the person wiring it into a real product.',
    ],
    deliverables: [
      'Solana and EVM integration: wallets, swaps, on-chain data',
      'Trading systems and bots, transaction optimisation',
      'Provably fair and cryptographic product mechanics',
      'Smart contract integration and pre-launch review tooling',
    ],
    proof: [
      { slug: 'slops', label: 'SLOPS', note: 'provably fair casino, live on the Solana dApp Store' },
      { slug: 'nocturne', label: 'Nocturne', note: 'protocol-level privacy R&D on Solana' },
      { slug: 'trader-native-os', label: 'Trader-Native Mobile OS', note: 'custom Android OS for Web3 traders' },
    ],
    stack: ['Solana', 'Anchor', 'Rust', 'EVM', 'Solidity', 'TypeScript', 'ZK-SNARKs'],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return servicesData.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return servicesData.map((s) => s.slug);
}
