'use client'

import { usePathname } from 'next/navigation'

// On every page: tells Google what LabelNest is as an entity, separate
// from any single page's content.
const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LabelNest India Private Limited',
  alternateName: 'LabelNest',
  url: 'https://labelnest.in',
  logo: 'https://labelnest.in/og-default.png',
  description: 'LabelNest is a private markets data company in Bengaluru. NestLens is its platform: Atlas, Exchange, Command, Ascent, Orbit and Connect. NestHR is its HR and campus-placement OS. Built in India.',
  founders: [{ '@type': 'Person', name: 'Ankit Suman', jobTitle: 'Founder and Director', url: 'https://labelnest.in/about/ankit' }],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 33, 4th Floor, 1st Main, CBI Main Rd, HMT Layout, Ganganagar',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560032',
    addressCountry: 'IN',
  },
  sameAs: ['https://www.linkedin.com/company/labelnest-india'],
  contactPoint: [{ '@type': 'ContactPoint', email: 'contact@labelnest.in', contactType: 'customer support', areaServed: 'IN', availableLanguage: 'English' }],
}

// Left out on country pages: Google marks these SoftwareApplication items invalid there (no price or rating to state).
const OFFERS = {
  makesOffer: [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'SoftwareApplication',
        name: 'NestLens',
        url: 'https://nestlens.labelnest.in',
        applicationCategory: 'BusinessApplication',
        description: 'Private markets platform: Atlas, Exchange, Command, Ascent, Orbit and Connect.',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'SoftwareApplication',
        name: 'NestHR',
        url: 'https://nesthr.labelnest.in',
        applicationCategory: 'BusinessApplication',
        description: 'HR and placement OS: 7 modules including PlacementOS for campus recruitment.',
      },
    },
  ],
}

export default function OrganizationSchema() {
  const pathname = usePathname()
  const isCountryPage = pathname === '/countries' || pathname.startsWith('/countries/')
  const schema = isCountryPage ? ORGANIZATION_SCHEMA : { ...ORGANIZATION_SCHEMA, ...OFFERS }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
