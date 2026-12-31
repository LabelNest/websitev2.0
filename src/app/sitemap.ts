import { MetadataRoute } from 'next'
import { getBriefings, getLegalDocuments, getTeamMembers } from '@/lib/db'
import { LISTED_ANNOUNCEMENTS } from '@/lib/announcements'
import { publicReviews, SECTIONS } from '@/lib/annualReviews'
import { LISTED_PARTNERS } from '@/lib/partners'
import { PRODUCTS, DEMO_DATE } from '@/lib/demos'
import { getTeamData } from '@/lib/team-feed'
import { PLAYBOOKS, CHECKED } from '@/lib/playbooks'
import { RESOURCES, HUBS, RESOURCES_CHECKED } from '@/lib/resources'
import { AUDIENCE_IDS, CALCULATOR, TOOLS } from '@/lib/tools/configs'
import { getCountries } from '@/lib/markets'
import { isIndexable } from '@/lib/markets-shared'

const baseUrl = 'https://labelnest.in'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [briefings, legalDocs, teamMembers, teamData] = await Promise.all([
    getBriefings().catch(() => []),
    getLegalDocuments().catch(() => []),
    getTeamMembers().catch(() => []),
    getTeamData().catch(() => ({ people: [] })),
  ])

  // Country pages with enough records; the date is that of the newest record, so it moves only when the numbers do.
  const countries = (await getCountries().catch(() => [])).filter((c) => isIndexable(c.organisations))
  const marketPages: MetadataRoute.Sitemap = countries.length
    ? [
        { url: `${baseUrl}/countries`, lastModified: new Date(countries.map((c) => c.latest).sort().at(-1)!), changeFrequency: 'weekly', priority: 0.8 },
        ...countries.map((c) => ({ url: `${baseUrl}/countries/${c.slug}`, lastModified: new Date(c.latest), changeFrequency: 'weekly' as const, priority: 0.7 })),
      ]
    : []

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/who-we-serve`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/who-we-serve/gp`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/who-we-serve/lp`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/who-we-serve/founder`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/numbers`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/tools`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    ...[...AUDIENCE_IDS, CALCULATOR.id, 'sebi-compliance-dates', 'fund-calculators', ...TOOLS.map((t) => t.id)].map((s) => ({ url: `${baseUrl}/tools/${s}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${baseUrl}/tools/privacy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/who-we-serve/incubator`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/who-we-serve/partner`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/who-we-serve/researcher`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/who-we-serve/exchange`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/nestlens`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/nestlens/intelligence`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/nestlens/intelligence/observatory`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/nestlens/exchange`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/nestlens/capital`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/nestlens/orbit`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/nestlens/command`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/nestlens/connect`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/nestlens/pricing`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/sentinel`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/access`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/samaroh`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/nesthr`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/ecosystem`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/briefings`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.85 },
    { url: `${baseUrl}/announcements`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...LISTED_ANNOUNCEMENTS.map((a) => ({ url: `${baseUrl}/announcements/${a.slug}`, lastModified: new Date(a.date), changeFrequency: 'monthly' as const, priority: 0.75 })),
    { url: `${baseUrl}/annual-review`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    ...publicReviews().map((r) => ({ url: `${baseUrl}/annual-review/${r.slug}`, lastModified: new Date(r.published ?? new Date()), changeFrequency: 'yearly' as const, priority: 0.7 })),
    ...publicReviews().flatMap((r) => SECTIONS.map((s) => ({ url: `${baseUrl}/annual-review/${r.slug}/${s.slug}`, lastModified: new Date(r.published ?? new Date()), changeFrequency: 'yearly' as const, priority: 0.6 }))),
    { url: `${baseUrl}/demo`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    ...PRODUCTS.map((p) => ({ url: `${baseUrl}/demo/${p.slug}`, lastModified: new Date(DEMO_DATE), changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${baseUrl}/partners`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/partners-and-clients`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    ...LISTED_PARTNERS.map((p) => ({ url: `${baseUrl}/partners-and-clients/${p.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about/ankit`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/team`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/careers`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.75 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/legal`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
  ]

  // Comparison pages — high-intent search traffic, quarterly is close
  // enough to Next.js's 'monthly' bucket (no 'quarterly' value exists).
  const vsPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/vs/preqin`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/vs/pitchbook`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/vs/docsend`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/carta`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/datarade`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/neudata`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/dakota`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/cb-insights`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/crunchbase`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/dealroom`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/capital-iq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/bloomberg`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/tracxn`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/venture-intelligence`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/sourcescrub`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/grata`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/factset`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/foundersuite`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/visible`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/pulley`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/gust`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/angellist`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/dropbox`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/google-drive`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/datasite`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/juniper-square`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/dynamo`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/allvue`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/efront`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/dealcloud`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/altvia`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/fundcount`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/intralinks`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/ideals`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/aws-data-exchange`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/snowflake-marketplace`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/nasdaq-data-link`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/dawex`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/scale-ai`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/appen`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/labelbox`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/toloka`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/keka`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/darwinbox`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/greythr`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/zoho-people`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/pocket-hrms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/hrone`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/bamboohr`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/rippling`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/deel`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/vs/freshteam`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/vs/greenhouse`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/vs/ashby`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
  ]

  const briefingPages: MetadataRoute.Sitemap = briefings.map(b => ({
    url: `${baseUrl}/briefings/${b.slug}`,
    lastModified: b.created_at ? new Date(b.created_at) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  const playbookPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/briefings/playbooks/fundraising-support`, lastModified: new Date('2026-12-14'), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/briefings/avlokan`, lastModified: new Date('2026-12-14'), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/briefings/playbooks`, lastModified: new Date(CHECKED), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${baseUrl}/resources`, lastModified: new Date(RESOURCES_CHECKED), changeFrequency: 'monthly' as const, priority: 0.7 },
    ...RESOURCES.map(r => ({ url: `${baseUrl}/resources/${r.slug}`, lastModified: new Date(RESOURCES_CHECKED), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...HUBS.map(h => ({ url: `${baseUrl}/for/${h.slug}`, lastModified: new Date(RESOURCES_CHECKED), changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...PLAYBOOKS.map(p => ({ url: `${baseUrl}/briefings/playbooks/${p.slug}`, lastModified: new Date(CHECKED), changeFrequency: 'monthly' as const, priority: 0.6 })),
  ]

  const legalPages: MetadataRoute.Sitemap = legalDocs.map(d => ({
    url: `${baseUrl}/legal/${d.slug}`,
    lastModified: d.last_updated ? new Date(d.last_updated) : new Date(),
    changeFrequency: 'yearly' as const,
    priority: 0.4,
  }))

  // Only members with a real slug have a /team/[slug] page at all --
  // TeamMember.slug is nullable (see lib/db.ts).
  // A website-table slug spelled differently from the feed's ("a_b" for "a-b") is an old address that redirects, so it is not listed.
  const feedSlugs = new Set(teamData.people.map(p => p.slug))
  const oldSpelling = (slug: string) => !feedSlugs.has(slug) && feedSlugs.has(slug.toLowerCase().replace(/_/g, '-'))
  const teamSlugs = [...new Set([...feedSlugs, ...teamMembers.flatMap(m => (m.slug && !oldSpelling(m.slug) ? [m.slug] : []))])]
  const teamPages: MetadataRoute.Sitemap = teamSlugs
    .map(slug => ({
      url: `${baseUrl}/team/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }))

  return [...staticPages, ...marketPages, ...vsPages, ...briefingPages, ...playbookPages, ...legalPages, ...teamPages]
}
