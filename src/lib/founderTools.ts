// The free founder tools on Ascent (ascent.labelnest.in). Anchor text uses the target phrases and never "fundable score" or "readiness score" alone.
const BASE = 'https://ascent.labelnest.in'

export type ToolKey = 'srl' | 'score' | 'deck' | 'fit' | 'pmf'

export const FOUNDER_TOOLS: Record<ToolKey, { path: string; anchor: string; blurb: string }> = {
  srl: { path: '/tools/startup-readiness-level', anchor: 'startup readiness level', blurb: 'Find your startup readiness level, from 0 to 9 across six areas, in three minutes.' },
  score: { path: '/tools/investor-readiness-score', anchor: 'investor readiness score', blurb: 'Check your investor readiness score and your startup fundability score.' },
  deck: { path: '/tools/pitch-deck-analyzer', anchor: 'pitch deck analyzer', blurb: 'Run your deck through the pitch deck analyzer before it reaches an investor.' },
  fit: { path: '/tools/founder-market-fit', anchor: 'founder market fit', blurb: 'Test your founder market fit.' },
  pmf: { path: '/tools/product-market-fit', anchor: 'product market fit', blurb: 'Test your product market fit.' },
}

export const toolHref = (key: ToolKey, campaign: string): string =>
  `${BASE}${FOUNDER_TOOLS[key].path}?utm_source=labelnest&utm_medium=web&utm_campaign=${encodeURIComponent(campaign)}`

export const toolsIndexHref = (campaign: string): string => `${BASE}/tools?utm_source=labelnest&utm_medium=web&utm_campaign=${encodeURIComponent(campaign)}`

/** Playbooks whose readers are founders. Investor-side playbooks are left out on purpose. */
export const PLAYBOOK_TOOLS: Record<string, ToolKey[]> = {
  'seed-vc-firms-in-india': ['score', 'srl'],
  'angel-funds-in-india': ['score', 'srl'],
  'seed-rounds-in-india-this-month': ['score', 'srl'],
  'seed-vc-funds-for-saas-in-india': ['deck'],
  'family-offices-in-india': ['deck'],
  'corporate-venture-arms-in-india': ['deck'],
  'open-grants-for-startups-in-india': ['deck', 'pmf'],
  'startup-competitions-open-in-india': ['deck', 'pmf'],
}
