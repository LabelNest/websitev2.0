/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Cloudflare R2 public bucket
      {
        protocol: 'https',
        hostname: 'assets.labelnest.in',
        pathname: '/**',
      },
      // R2 public r2.dev URL
      {
        protocol: 'https',
        hostname: 'pub-a36a86a8b72a466f95980705b327476f.r2.dev',
        pathname: '/**',
      },
      // R2 direct URL (before custom domain is set up)
      {
        protocol: 'https',
        hostname: '*.r2.cloudflarestorage.com',
        pathname: '/**',
      },
      // Supabase CDN (legacy team photos)
      {
        protocol: 'https',
        hostname: 'hdwfndjlgkjcjwxxciwn.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  // Short shareable demo links: labelnest.in/orbit and labelnest.in/ascent serve
  // the /demo/<slug> pages (the short URL stays in the address bar). Add a line
  // here when a new demo in src/lib/demos.ts should get a short link.
  async rewrites() {
    return [
      { source: '/orbit', destination: '/demo/orbit' },
      { source: '/ascent', destination: '/demo/ascent' },
    ]
  },
  async redirects() {
    return [
      // The 2026 year-end gift page closed with the offer; links in the emails sent then still point here.
      { source: '/gift', destination: '/', permanent: false },
      // The guides moved into each product's demo page on 2026-12-27.
      { source: '/demo/guide', destination: '/demo', permanent: true },
      { source: '/demo/guide/:path*', destination: '/demo', permanent: true },
      // The country pages first went out under /markets; Atlas already has a screen called Markets.
      { source: '/markets', destination: '/countries', permanent: true },
      { source: '/markets/:path*', destination: '/countries/:path*', permanent: true },
      // Links in NestLens emails sent before 2026-12-07 pointed at this site (a mail-sending service had no app address set, so it fell back to labelnest.in).
      // None of these paths exist here; each is an app page, so people who click an old email land on the right place. Temporary, not permanent.
      { source: '/subscription', destination: 'https://nestlens.labelnest.in/workspace/subscription', permanent: false },
      { source: '/workspace/subscription', destination: 'https://nestlens.labelnest.in/workspace/subscription', permanent: false },
      { source: '/cr', destination: 'https://ascent.labelnest.in/cr', permanent: false },
      { source: '/cr/:path*', destination: 'https://ascent.labelnest.in/cr/:path*', permanent: false },
      { source: '/intelligence', destination: 'https://nestlens.labelnest.in/intelligence', permanent: false },
      { source: '/intelligence/:path*', destination: 'https://nestlens.labelnest.in/intelligence/:path*', permanent: false },
      { source: '/dashboard', destination: 'https://nestlens.labelnest.in/dashboard', permanent: false },
      { source: '/cohort', destination: 'https://ascent.labelnest.in/cohort', permanent: false },
      { source: '/annual-review/2025-26', destination: '/annual-review/year-1', permanent: true },
      { source: '/annual-review/2025-26/:section', destination: '/annual-review/year-1/:section', permanent: true },
      { source: '/annual-review/2026-27', destination: '/annual-review/year-2', permanent: true },
      { source: '/annual-review/2026-27/:section', destination: '/annual-review/year-2/:section', permanent: true },
      { source: '/atlas', destination: '/announcements/atlas-what-you-can-do', permanent: false },
      { source: '/products/nestlens', destination: '/nestlens', permanent: true },
      { source: '/products/nesthr', destination: '/nesthr', permanent: true },
      { source: '/team/ankit-kumar-suman', destination: '/about/ankit', permanent: true },
      // Legacy pre-migration URLs still indexed/linked (confirmed via GSC 2026-08-16:
      // git history shows none of these routes ever existed in this Next.js repo, so
      // they're leftover index entries from the prior site). /products and /labs have
      // confirmed real recent search-click traffic (846 and 127 impressions) landing
      // on a 404 right now.
      { source: '/products', destination: '/ecosystem', permanent: true },
      { source: '/labs', destination: '/ecosystem', permanent: true },
      { source: '/blog', destination: '/briefings', permanent: true },
      { source: '/solutions', destination: '/services', permanent: true },
      { source: '/partnerships', destination: '/contact', permanent: true },
      // One partner page: the old technology and venture page now lives inside /partners
      { source: '/partner-with-us', destination: '/partners', permanent: true },
      { source: '/labelnest-platforms', destination: '/ecosystem', permanent: true },
      { source: '/data-research-intelligence', destination: '/nestlens/intelligence', permanent: true },
      { source: '/data-annotation', destination: '/nestlens/exchange', permanent: true },
      // Named-competitor comparison pages removed 2026-08-23 -- real content
      // was a comparison table naming specific competitors by name, kept
      // only for SEO, not meant to be a visible standing part of the site.
      // Redirected (not 404'd) to each page's own real subject-matter home,
      // since these may already be indexed/bookmarked.
      { source: '/ai-data-marketplace', destination: '/nestlens/exchange', permanent: true },
      { source: '/best-private-market-data-platforms', destination: '/nestlens/intelligence', permanent: true },
      { source: '/data-marketplace', destination: '/nestlens/exchange', permanent: true },
      { source: '/english-privacy-policy', destination: '/legal/privacy', permanent: true },
      { source: '/copy-of-about-us', destination: '/about', permanent: true },
      { source: '/accessibility-statement', destination: '/legal', permanent: true },
    ]
  },
}

module.exports = nextConfig
