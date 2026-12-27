// The demo library: /demo lists every video, /demo/<product> holds that product's videos and how-to guide.
// Videos live in the public R2 bucket (upload with `node scripts/upload-demo.mjs <file> <slug> <poster>`).
// File keys, lengths and chapter times are in demoMedia.ts; words are here.
import { MEDIA } from './demoMedia'

export const SITE_URL = 'https://labelnest.in'

const R2_PUBLIC_URL = (process.env.R2_PUBLIC_URL ?? 'https://pub-a36a86a8b72a466f95980705b327476f.r2.dev').replace(/\/$/, '')

export const KINDS = ['Overview', 'Walkthrough', 'By role'] as const
export type Kind = (typeof KINDS)[number]

export interface Product {
  slug: string
  name: string
  tagline: string
  blurb: string
  href: string
  /** Products people usually look at next, for "People also watch". */
  related: string[]
}

export const PRODUCTS: Product[] = [
  { slug: 'labelnest', name: 'LabelNest', tagline: 'The whole platform', blurb: 'What LabelNest does and how the products connect. Start here if you are new.', href: '/about', related: ['atlas', 'command', 'ascent'] },
  { slug: 'atlas', name: 'Atlas', tagline: 'Private-market data', blurb: 'Search firms, funds, companies and people, follow what changes, and ask questions of the data.', href: '/nestlens/intelligence', related: ['exchange', 'command', 'connect'] },
  { slug: 'ascent', name: 'Ascent', tagline: 'For founders and cohorts', blurb: 'One data room, one readiness level, and the things you need to raise.', href: '/nestlens/capital', related: ['connect', 'orbit', 'command'] },
  { slug: 'command', name: 'Command', tagline: 'For fund managers', blurb: 'Deals, portfolio, investors, capital calls, reports and compliance for your fund.', href: '/nestlens/command', related: ['sentinel', 'atlas', 'connect'] },
  { slug: 'orbit', name: 'Orbit', tagline: 'For incubators and programmes', blurb: 'Applications, startups, mentors, money and reporting for your programme.', href: '/nestlens/orbit', related: ['ascent', 'connect', 'command'] },
  { slug: 'connect', name: 'Connect', tagline: 'Mentors, partners and deal flow', blurb: 'Where founders, mentors, legal partners and investors find each other.', href: '/nestlens/connect', related: ['ascent', 'orbit', 'exchange'] },
  { slug: 'exchange', name: 'Exchange', tagline: 'Data marketplace', blurb: 'Buy and sell datasets, research and data services, with samples and escrow.', href: '/nestlens/exchange', related: ['atlas', 'connect', 'sentinel'] },
  { slug: 'sentinel', name: 'Sentinel', tagline: 'Investment and AI risk', blurb: 'Find where a portfolio or an AI system can hurt you. In beta.', href: '/sentinel', related: ['command', 'atlas', 'exchange'] },
]

export interface Video {
  slug: string
  product: string
  kind: Kind
  title: string
  summary: string
}

export const VIDEOS: Video[] = [
  { slug: 'labelnest-overview', product: 'labelnest', kind: 'Overview', title: 'LabelNest in four minutes', summary: 'What we do, and how the products share one set of facts.' },
  { slug: 'atlas-walkthrough', product: 'atlas', kind: 'Walkthrough', title: 'Atlas walkthrough', summary: 'Search, profiles, markets, news, deal discovery and reports.' },
  { slug: 'ascent-overview', product: 'ascent', kind: 'Overview', title: 'Ascent overview', summary: 'Your readiness level, data room, pitch deck and sharing.' },
  { slug: 'ascent-walkthrough', product: 'ascent', kind: 'Walkthrough', title: 'Ascent walkthrough', summary: 'Every step from an empty data room to investor ready.' },
  { slug: 'ascent-cohort-deal-flow', product: 'ascent', kind: 'By role', title: 'Deal flow for programme teams', summary: 'The cohort board: startups, introductions, consent and reports.' },
  { slug: 'command-overview', product: 'command', kind: 'Overview', title: 'Command overview', summary: 'A fund in one place, in five minutes.' },
  { slug: 'command-walkthrough', product: 'command', kind: 'Walkthrough', title: 'Command full walkthrough', summary: 'Every area of Command, in thirteen chapters.' },
  { slug: 'orbit-overview', product: 'orbit', kind: 'Overview', title: 'Orbit overview', summary: 'A programme from call for applications to report.' },
  { slug: 'orbit-walkthrough', product: 'orbit', kind: 'Walkthrough', title: 'Orbit walkthrough and admin settings', summary: 'Selection, support, money, reporting, roles and settings.' },
  { slug: 'connect-mentors', product: 'connect', kind: 'By role', title: 'For mentors', summary: 'Get listed, set your sessions and take bookings.' },
  { slug: 'connect-founders', product: 'connect', kind: 'By role', title: 'For founders finding a mentor', summary: 'Find the right person and book a session.' },
  { slug: 'connect-deal-scouting', product: 'connect', kind: 'By role', title: 'For deal scouting', summary: 'Investment theses, applications and deal flow.' },
  { slug: 'connect-legal-partners', product: 'connect', kind: 'By role', title: 'For legal and compliance partners', summary: 'Your listing, requests and how work is tracked.' },
  { slug: 'exchange-walkthrough', product: 'exchange', kind: 'Walkthrough', title: 'Exchange walkthrough', summary: 'Browse, sample, buy, request, negotiate and sell.' },
  { slug: 'sentinel-overview', product: 'sentinel', kind: 'Overview', title: 'Sentinel overview', summary: 'Investment risk and AI risk in under five minutes.' },
  { slug: 'sentinel-investment-risk', product: 'sentinel', kind: 'Walkthrough', title: 'Investment risk walkthrough', summary: 'Concentration, valuation, exits, stress, operations and the report.' },
  { slug: 'sentinel-ai-risk', product: 'sentinel', kind: 'Walkthrough', title: 'AI risk walkthrough', summary: 'One register of your AI systems, scored in seven areas.' },
]

export const DEMO_DATE = '2026-12-27'

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug)
export const videosFor = (product: string) => VIDEOS.filter((v) => v.product === product)

// The short links people already share (labelnest.in/orbit, /ascent) are rewrites in next.config.js.
export function demoUrl(slug: string): string {
  return slug === 'orbit' || slug === 'ascent' ? `${SITE_URL}/${slug}` : `${SITE_URL}/demo/${slug}`
}

export function r2Url(key: string): string {
  return `${R2_PUBLIC_URL}/${key}`
}

export interface PlayableVideo extends Video {
  src: string
  poster: string
  seconds: number
  chapters: [number, string][]
}

export function playable(v: Video): PlayableVideo {
  const m = MEDIA[v.slug]
  return { ...v, src: r2Url(m.videoKey), poster: r2Url(m.posterKey), seconds: m.seconds, chapters: m.chapters }
}

export const ALL_PLAYABLE = (): PlayableVideo[] => VIDEOS.map(playable)
