import type { Metadata } from 'next'
import { Newsreader, Hanken_Grotesk } from 'next/font/google'
import ScrollToTop from '@/components/ScrollToTop'
import KaiWidget from '@/components/KaiWidget'
import Festive from '@/components/Festive'
import OrganizationSchema from '@/components/OrganizationSchema'
import StatsStripServer from '@/components/StatsStripServer'
import { GA_SNIPPET } from '@/lib/analytics'
import './globals.css'
import './ln.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'LabelNest | Private market data you can trace to its source',
    template: '%s | LabelNest',
  },
  description:
    'LabelNest is a private markets data company in Bengaluru. We make reviewed data, and the software to use it, for the managers, founders and institutions that global platforms treat as an afterthought.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://labelnest.in'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://labelnest.in',
    siteName: 'LabelNest',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@labelnest',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'LabelNest',
  url: 'https://labelnest.in',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${newsreader.variable} ${hanken.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: GA_SNIPPET }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              /* The site is light. An older saved "dark" choice is ignored. */
              document.documentElement.setAttribute('data-theme', 'light');
            `,
          }}
        />
        <OrganizationSchema />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
        />
      </head>
      <body><ScrollToTop /><Festive /><StatsStripServer />{children}<KaiWidget /></body>
    </html>
  )
}
