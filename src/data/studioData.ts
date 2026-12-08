export interface CaseStudy {
  id: string
  client: string
  category: 'Product UI' | 'Design System' | 'Launch Engine'
  year: string
  headline: string
  summary: string
  challenge: string
  architecture: string
  stack: string[]
  metrics: { label: string; value: string }[]
  accent: string
  previewType: 'compute' | 'treasury' | 'observability'
}

export interface SprintWeek {
  week: string
  phase: string
  title: string
  summary: string
  deliverables: string[]
  artifactTag: string
}

export interface EstimatorTier {
  id: string
  name: string
  basePrice: number
  baseWeeks: number
  tagline: string
  includes: string[]
}

export interface EstimatorAddon {
  id: string
  label: string
  description: string
  price: number
  weeks: number
}

export const HERO_METRICS = [
  { value: '99.4', label: 'Avg Lighthouse' },
  { value: '3.8 wks', label: 'Median to launch' },
  { value: '$410M+', label: 'Client capital raised' },
  { value: '14 ms', label: 'Median UI response' },
] as const

export const CLIENT_LOGOS = [
  { name: 'Kestrel Cloud', sector: 'Compute' },
  { name: 'Nori Treasury', sector: 'FinTech' },
  { name: 'Monolith AI', sector: 'Inference' },
  { name: 'Vektor Labs', sector: 'DevTools' },
  { name: 'Helios Grid', sector: 'Energy' },
  { name: 'Arcadia Bio', sector: 'Genomics' },
] as const

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kestrel-cloud',
    client: 'Kestrel Cloud',
    category: 'Launch Engine',
    year: '2026',
    headline: 'Rebuilt an infrastructure site around live GPU cluster telemetry.',
    summary:
      'Replaced a static pitch deck site with an interactive region-latency explorer and instant cluster cost estimator.',
    challenge:
      'Kestrel had faster cold-starts than hyperscalers, but their marketing site looked indistinguishable from template SaaS clones—enterprise CTOs bounced before booking.',
    architecture:
      'Built a dark-slate product narrative backed by a live WebGL-free SVG cluster topology canvas, interactive pricing math, and sub-second page loads across 18 marketing routes.',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Motion', 'Edge Caching'],
    metrics: [
      { label: 'Enterprise demos', value: '+48%' },
      { label: 'Median LCP', value: '0.62s' },
      { label: 'Delivery cycle', value: '4 wks' },
    ],
    accent: '#38bdf8',
    previewType: 'compute',
  },
  {
    id: 'nori-treasury',
    client: 'Nori Treasury',
    category: 'Design System',
    year: '2026',
    headline: 'Unified 140+ financial components across web, docs, and onboarding.',
    summary:
      'Engineered an accessible multi-surface token architecture and zero-friction KYB onboarding flow for CFO teams.',
    challenge:
      'Three product squads shipped conflicting tables, inputs, and modal behaviors, driving support tickets and a 44% abandonment spike mid-onboarding.',
    architecture:
      'Authored a strict semantic token pipeline with automated WCAG AA contrast checks, keyboard-first command workflows, and tabular-numeral ledger primitives.',
    stack: ['Design Tokens', 'Radix Primitives', 'TypeScript', 'Storybook', 'Vitest'],
    metrics: [
      { label: 'Onboarding drop-off', value: '-62%' },
      { label: 'System primitives', value: '142' },
      { label: 'WCAG AA score', value: '100%' },
    ],
    accent: '#34d399',
    previewType: 'treasury',
  },
  {
    id: 'monolith-ai',
    client: 'Monolith AI',
    category: 'Product UI',
    year: '2026',
    headline: 'Designed a 60fps trace workbench that helped close a $38M Series A.',
    summary:
      'Turned raw LLM inference spans into a keyboard-driven debugging surface and embedded an interactive sandbox directly on the homepage.',
    challenge:
      'Engineers loved Monolith’s SDK, yet prospects struggled to grasp trace diffing without signing up and wiring production keys first.',
    architecture:
      'Designed the core trace waterfall UI and ported a deterministic sandbox version directly to the landing page so visitors inspect latency regressions in 10 seconds.',
    stack: ['React', 'Motion', 'Virtual Lists', 'Tailwind CSS', 'Web Workers'],
    metrics: [
      { label: 'Self-serve activation', value: '3.1x' },
      { label: 'Trace frame budget', value: '60 fps' },
      { label: 'Post-launch round', value: '$38M' },
    ],
    accent: '#818cf8',
    previewType: 'observability',
  },
]

export const SPRINT_WEEKS: SprintWeek[] = [
  {
    week: '01',
    phase: 'Architecture & Positioning',
    title: 'Strip the noise, lock the narrative and token skeleton.',
    summary:
      'We audit your product, interview founders, sharpen every headline, and define surface hierarchy, typography, and interactive demo specs in Figma and code.',
    deliverables: [
      'Conversion wireframe & copy architecture',
      'Semantic dark/light token foundation',
      'Interactive demo technical blueprint',
    ],
    artifactTag: 'SPEC + TOKENS',
  },
  {
    week: '02',
    phase: 'Core System & Live Workbench',
    title: 'Build the real React architecture—no throwaway mockups.',
    summary:
      'We move directly into production TypeScript components, assembling the flagship interactive previews and responsive layout grid on a live staging URL.',
    deliverables: [
      'Typed React + Tailwind component library',
      'Hero & bento interactive product demos',
      'Live staging link updated daily',
    ],
    artifactTag: 'STAGING v1',
  },
  {
    week: '03',
    phase: 'Motion Choreography & Craft',
    title: 'Dial in physics, micro-interactions, and keyboard polish.',
    summary:
      'We tune spring physics, layout transitions, hover lighting, command palettes, and form state handling until every click feels tactile and instantaneous.',
    deliverables: [
      'Motion choreography & reduced-motion parity',
      'Command palette & scope/pricing tools',
      'Responsive pass from 375px to 1600px',
    ],
    artifactTag: 'CRAFT PASS',
  },
  {
    week: '04',
    phase: 'Hardening, SEO & Handoff',
    title: 'Audit Core Web Vitals, WCAG AA, and hand over a clean repo.',
    summary:
      'Every ship goes through bundle inspection, contrast checks, Open Graph/JSON-LD wiring, and a clean repository runbook your internal team can extend immediately.',
    deliverables: [
      '98+ Lighthouse performance & SEO audit',
      'WCAG 2.1 AA accessibility verification',
      'Zero-bloat repo + operational runbook',
    ],
    artifactTag: 'PRODUCTION',
  },
]

export const ESTIMATOR_TIERS: EstimatorTier[] = [
  {
    id: 'launch-sprint',
    name: 'Flagship Landing Sprint',
    basePrice: 10000,
    baseWeeks: 3,
    tagline: 'High-conviction single-page product launch built to convert technical buyers.',
    includes: [
      'Positioning & conversion copywriting',
      'Custom dark-slate visual system',
      '1 live interactive hero preview',
      'Responsive React + Motion codebase',
    ],
  },
  {
    id: 'interactive-studio',
    name: 'Interactive Marketing Engine',
    basePrice: 18000,
    baseWeeks: 5,
    tagline: 'Multi-section flagship site with interactive sandboxes, case studies, and scope tools.',
    includes: [
      'Everything in Flagship Sprint',
      '3+ bespoke interactive UI demos',
      'Case study system & command palette',
      'Technical SEO, OG & Core Web Vitals pass',
    ],
  },
  {
    id: 'product-system',
    name: 'Product UI + Design System',
    basePrice: 28000,
    baseWeeks: 7,
    tagline: 'Full flagship web presence plus production application interface and token library.',
    includes: [
      'Everything in Marketing Engine',
      'Reusable token-driven component library',
      'Core application workspace screens',
      'Team handoff workshop & documentation',
    ],
  },
]

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  {
    id: 'interactive-demos',
    label: 'Extra Interactive Product Sandbox',
    description: 'Clickable mini-app or telemetry simulator embedded directly on the page.',
    price: 3500,
    weeks: 1,
  },
  {
    id: 'design-tokens',
    label: 'Figma + Code Token Pipeline',
    description: 'Synced semantic variables, component specs, and documented primitives.',
    price: 2500,
    weeks: 1,
  },
  {
    id: 'motion-pack',
    label: 'Bespoke Motion Choreography',
    description: 'Custom spring curves, layoutId transitions, and scroll-linked narratives.',
    price: 2000,
    weeks: 0.5,
  },
  {
    id: 'perf-seo',
    label: 'Performance & Accessibility Audit',
    description: 'WCAG 2.1 AA sign-off, bundle tuning, structured data, and OG templates.',
    price: 1500,
    weeks: 0.5,
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Strata shipped in four weeks what two traditional agencies quoted four months for—and our enterprise demo requests jumped 48% the month we went live.',
    author: 'Elena Vance',
    role: 'Co-founder & CTO',
    company: 'Kestrel Cloud',
    initials: 'EV',
    metric: '+48% demos',
  },
  {
    quote:
      'Every surface, keyboard shortcut, and state transition feels deliberate. Investors literally spent ten minutes clicking our homepage sandbox during diligence.',
    author: 'Marcus Chen',
    role: 'Founder & CEO',
    company: 'Monolith AI',
    initials: 'MC',
    metric: '$38M Series A',
  },
  {
    quote:
      'They handed over the cleanest TypeScript and token architecture our frontend team has ever inherited. Zero CSS sprawl, 100% WCAG AA out of the box.',
    author: 'Priya Nair',
    role: 'VP of Product Design',
    company: 'Nori Treasury',
    initials: 'PN',
    metric: '-62% drop-off',
  },
] as const
