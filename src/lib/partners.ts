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
  urlText?: string // link text for url: the site's own name, for example deogharangels.in
  announcementSlug?: string // slug in src/lib/announcements.ts
  unlisted?: boolean // link-only: left out of the partners list and sitemap, and not indexed
}

export const PARTNERS: Partner[] = [
  {
    slug: 'launchpadx',
    name: 'LaunchPadX',
    group: 'ecosystem',
    logo: '/logos/launchpadx.jpg',
    summary: 'A 12-month startup acceleration programme from VetriaAI Innovation: incubation, MVP development and investor-mentors, with Ascent for investment readiness.',
    about: [
      'LaunchPadX is an initiative of VetriaAI Innovation Private Limited, a DPIIT-recognised and MSME-registered AI, HR tech and EdTech company in Hyderabad. Its 12-month Startup Acceleration Programme gives students and early-stage founders incubation, MVP development as per the scope agreed with each startup, investor-mentors and an investor track.',
      'Together with LabelNest, LaunchPadX introduces structured profiling and investment-readiness preparation early in the startup journey: LaunchPadX evaluates and supports its startups, and LabelNest provides Ascent, access to mentors through Connect and, where a founder consents, introductions to suitable investors. NestLens Ascent users can in turn step into LaunchPadX to become market ready.',
    ],
    url: 'https://launchpadxv.in/',
    announcementSlug: 'labelnest-launchpadx-startup-readiness-partnership',
  },
  {
    slug: 'soft-skill-technology',
    name: 'Soft Skill Technology',
    group: 'strategic',
    logo: '/logos/sst.jpg',
    summary: 'Venture technology partner for founders and incubators: roadmaps, MVPs and Fractional CTO advisory.',
    about: [
      'Soft Skill Technology (SST) bridges the gap between ambitious startup vision and scalable technology execution. As a dedicated Venture Technology Partner for founders, incubators and venture networks, SST delivers strategic technology roadmaps, architecture validation, MVP-to-scale engineering and Fractional CTO advisory.',
      'Together with LabelNest, SST helps founders build the product and then get ready for investors: SST on technology, LabelNest on investor-ready data rooms, readiness scoring and ecosystem connections through NestLens. SST is based in Nagpur, Maharashtra.',
    ],
    announcementSlug: 'labelnest-sst-strategic-partnership',
  },
  {
    slug: 'stealth-company',
    name: 'Stealth Company',
    group: 'strategic',
    summary: 'An emerging multi-sector venture across Education, Healthcare and Financial Services. LabelNest is its Technology, Product & Growth Partner.',
    about: [
      'LabelNest is the Strategic Technology, Product & Growth Partner of a stealth-mode venture building across Education, Healthcare and Financial Services, with a longer-term ambition to reach investment banking and private markets.',
      'LabelNest contributes product development, technology infrastructure, sales execution and channel distribution, and the two teams share in the growth through a revenue-sharing partnership. The venture will be named once it exits stealth.',
    ],
    announcementSlug: 'strategic-technology-product-growth-partnership',
  },
  {
    slug: 'deoghar-angels',
    name: 'Deoghar Angels',
    group: 'strategic',
    logo: '/logos/deoghar-angels.png',
    summary: 'An independent community of angel investors with a Deoghar connection, backing early startups from Jharkhand and Bihar.',
    about: [
      'Deoghar Angels is an independent community of angel investors with a Deoghar connection, backing early startups from Jharkhand and Bihar. It is not a fund and not part of LabelNest.',
      'LabelNest is its platform partner, and its applications and events run on NestLens Orbit.',
    ],
    url: 'https://www.deogharangels.in/',
    urlText: 'deogharangels.in',
  },
  {
    slug: 'ghar-ke-angels',
    name: 'Ghar ke Angels',
    group: 'strategic',
    logo: '/logos/ghar-ke-angels.svg',
    summary: 'The network of angel communities for non-metro cities, one community per town. Deoghar Angels is the first community.',
    about: [
      'Ghar ke Angels is the network of angel communities for non-metro cities, one community per town. Deoghar Angels is the first community, and it is limited to founders from Jharkhand and Bihar.',
      'LabelNest is the platform partner of Deoghar Angels, and its applications and events run on NestLens Orbit.',
    ],
    url: 'https://www.deogharangels.in/ghar-ke-angels',
    urlText: 'deogharangels.in/ghar-ke-angels',
  },
]

export function getPartner(slug: string): Partner | undefined {
  return PARTNERS.find((p) => p.slug === slug)
}

export const LISTED_PARTNERS: Partner[] = PARTNERS.filter((p) => !p.unlisted)
