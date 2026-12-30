// One list of site links, used by the top bar (Nav.tsx) and the footer (Footer.tsx), so the same page has the same name in both.
// Product sentences are the founder-approved definitions (PRODUCT_SENTENCE in resources.ts): keep them word for word.
import { toolHref, toolsIndexHref } from '@/lib/founderTools'
import { AVLOKAN_URL, ORBIT_FORM_BUILDER_URL, PRODUCT_SENTENCE as P } from '@/lib/resources'

export const LINKEDIN_URL = 'https://www.linkedin.com/company/labelnest-india' // the profile declared in the site's Organization markup (layout.tsx)
export const NESTLENS_DFI_URL = 'https://nestlens.labelnest.in/lps/development-finance-institutions'

export interface Product { name: string; text: string; works?: string; href: string }
export interface NamedLink { label: string; href: string }

/** The six NestLens products, in menu order. */
export const CORE_PRODUCTS: Product[] = [
  { name: 'Atlas', text: 'Reviewed data on funds, companies and people.', works: 'Feeds Command, Ascent, Orbit', href: '/nestlens/intelligence' },
  { name: 'Command', text: "The fund's workspace, from pipeline to LP reports.", works: 'Reads Ascent rooms · sourced from Atlas', href: '/nestlens/command' },
  { name: 'Ascent', text: "A founder's data room, and deal flow for programmes.", works: 'Syncs to Command · switched on by Orbit', href: '/nestlens/capital' },
  { name: 'Orbit', text: 'Run a programme from application to alumni.', works: 'Gives every startup an Ascent room', href: '/nestlens/orbit' },
  { name: 'Connect', text: 'Mentors, audit partners and fund scouting.', works: 'Reached from Ascent and Command', href: '/nestlens/connect' },
  { name: 'Exchange', text: 'Buy and sell structured datasets, with escrow.', works: 'Context from Atlas', href: '/nestlens/exchange' },
]

/** Everything else LabelNest offers. Text is the approved sentence for each. */
export const MORE_PRODUCTS: Product[] = [
  { name: 'Avlokan', text: P.avlokan, href: AVLOKAN_URL },
  { name: 'Samaroh', text: P.samaroh, href: '/samaroh' },
  { name: 'NestHR', text: P.nesthr, href: '/nesthr' },
  { name: 'Sentinel', text: P.sentinel, href: '/sentinel' },
  { name: 'Managed data services', text: 'Expert human data operations: data sourcing, AI training data annotation, entity enrichment, document extraction and custom workflows.', href: '/services' },
]

/** The four audience pages (the ones submitted to search engines) and the index of the longer guides. */
export const AUDIENCE_PAGES: NamedLink[] = [
  { label: 'For founders', href: '/for/founders' },
  { label: 'For incubators and ecosystem builders', href: '/for/incubators-and-ecosystem-builders' },
  { label: 'For investors and fund managers', href: '/for/investors-and-fund-managers' },
  { label: 'For companies and colleges', href: '/for/companies-and-colleges' },
]
export const AUDIENCE_INDEX: NamedLink = { label: 'All audience guides', href: '/who-we-serve' }

/** The "Who it is for" choices. Each leads to the audience page that matches it. */
export const WHO_CHOICES = [
  { name: 'I run a fund', text: 'Source, diligence, committee, LP reports.', uses: 'Command · Atlas · Ascent', href: '/for/investors-and-fund-managers' },
  { name: 'I invest as an LP', text: 'Research managers, then follow your own portfolio.', uses: 'Atlas · Command', href: '/for/investors-and-fund-managers' },
  { name: 'I am raising', text: 'One data room, shared only with consent.', uses: 'Ascent · Connect', href: '/for/founders' },
  { name: 'I run a programme', text: 'Applications to alumni, with a room for every startup.', uses: 'Orbit · Ascent', href: '/for/incubators-and-ecosystem-builders' },
  { name: 'I advise founders and funds', text: 'Be found, or join as a vetted mentor.', uses: 'Atlas · Connect', href: '/for/incubators-and-ecosystem-builders' },
  { name: 'I research private markets', text: 'Reviewed records with their sources.', uses: 'Atlas', href: '/for/investors-and-fund-managers' },
  { name: 'I buy or sell data', text: 'Verified sellers, escrow, quality scores.', uses: 'Exchange', href: '/for/investors-and-fund-managers' },
  { name: 'I run a company or a college', text: 'HR and campus placement, events, expert data services.', uses: 'NestHR · Samaroh', href: '/for/companies-and-colleges' },
]

/** Free tools and templates. `campaign` tags the Ascent and Orbit links by where they were clicked. */
export function freeToolLinks(campaign: string): NamedLink[] {
  return [
    { label: 'Free tools hub: score your operations', href: '/tools' },
    { label: 'All free founder tools', href: toolsIndexHref(campaign) },
    { label: 'Investor readiness score', href: toolHref('score', campaign) },
    { label: 'Pitch deck analyzer', href: toolHref('deck', campaign) },
    { label: 'Founder market fit', href: toolHref('fit', campaign) },
    { label: 'Product market fit', href: toolHref('pmf', campaign) },
    { label: 'Free incubator templates', href: '/resources' },
    { label: 'Incubator application form builder', href: ORBIT_FORM_BUILDER_URL },
    { label: 'Development finance institutions as LPs', href: NESTLENS_DFI_URL },
  ]
}

/** Pages people read to learn: the same names in the top bar's Company menu and the footer's Learn column. */
export const LEARN_LINKS: NamedLink[] = [
  { label: 'Countries', href: '/countries' },
  { label: 'Announcements', href: '/announcements' },
  { label: 'Briefings and newsletters', href: '/briefings' },
  { label: 'Research reports', href: '/reports' },
  { label: 'Observatory', href: '/nestlens/intelligence/observatory' },
  { label: 'Demo and Guides', href: '/demo' },
]

export const COMPANY_LINKS: NamedLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Careers', href: '/careers' },
  { label: 'Partners & Clients', href: '/partners-and-clients' },
  { label: 'Contact', href: '/contact' },
]

export const LEGAL_LINKS: NamedLink[] = [
  { label: 'Privacy', href: '/legal/privacy' },
  { label: 'Terms', href: '/legal/terms' },
  { label: 'Cookies', href: '/legal/cookies' },
  { label: 'Security', href: '/legal/security' },
  { label: 'All legal documents', href: '/legal' },
]

export const isExternal = (href: string): boolean => /^https?:\/\//.test(href)
