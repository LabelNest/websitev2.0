// Partners shown on /partners-and-clients. Each partner gets its own page at
// /partners-and-clients/<slug>, and links to an announcement when one exists.
// Add an object to PARTNERS and it appears under its group, with a sitemap entry.
// Only add a partner once they have agreed to be named.

export type PartnerGroupKey = 'strategic' | 'ecosystem' | 'technology' | 'channel'

export const PARTNER_GROUPS: { key: PartnerGroupKey; title: string; text: string }[] = [
  { key: 'strategic', title: 'Strategic partners', text: 'Organisations we build and grow with over the long term.' },
  { key: 'ecosystem', title: 'Ecosystem partners', text: 'Programmes, institutions and networks that work alongside us.' },
  { key: 'technology', title: 'Technology partners', text: 'Platforms and providers our products run on or integrate with.' },
  { key: 'channel', title: 'Channel partners', text: 'Advisers and introducers who bring LabelNest to their clients.' },
]

export interface Partner {
  slug: string
  name: string
  group: PartnerGroupKey
  logo?: string // full https URL
  summary: string // one line, shown on the card
  about: string[] // paragraphs on the partner's own page
  url?: string // partner's website
  announcementSlug?: string // slug in src/lib/announcements.ts
}

export const PARTNERS: Partner[] = []

export function getPartner(slug: string): Partner | undefined {
  return PARTNERS.find((p) => p.slug === slug)
}
