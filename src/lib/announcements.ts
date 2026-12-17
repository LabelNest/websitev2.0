// Announcements are plain data, not database rows: add a new object to the top
// of ANNOUNCEMENTS and it appears on /announcements, gets its own page at
// /announcements/<slug>, a copy-link button, and a sitemap entry.

export const SITE_URL = 'https://labelnest.in'

export type AnnouncementBlock =
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'note'; text: string }
  | { t: 'lead'; text: string }
  | { t: 'facts'; items: { label: string; value: string }[] }
  | { t: 'quote'; text: string; name: string; role: string }
  | { t: 'pillars'; items: { tag: string; title: string; text: string }[] }
  | { t: 'contact'; title: string; items: { label: string; value: string; href?: string }[] }
  | { t: 'cards'; items: { title: string; text?: string; bullets?: string[] }[] }
  | { t: 'steps'; items: { label: string; title: string; bullets: string[] }[] }
  | { t: 'compare'; left: { title: string; bullets: string[] }; right: { title: string; bullets: string[] } }

export interface Announcement {
  slug: string
  title: string
  summary: string
  date: string // YYYY-MM-DD
  tag: string
  readTime: string
  // Search keywords for the page's meta tags and structured data.
  keywords?: string[]
  body: AnnouncementBlock[]
  // Ready-to-paste text for LinkedIn and other social posts.
  social: string
  // Closing box at the foot of the page. Omit it for the default "Partner with us".
  cta?: { title: string; text: string; label: string; href: string }
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    slug: 'nestlens-angel-network-50-cities',
    title: 'NestLens partners with a community of angel communities, with a goal of 50 cities on one playbook',
    summary:
      'An angel network built as a community of communities is running on NestLens, with the goal of angel communities in 50 cities on one playbook. The first community is live. Every community runs operations on Orbit and Ascent and uses Avlokan as its main directory.',
    date: '2026-12-17',
    tag: 'Partnership',
    readTime: '6 min read',
    keywords: [
      'angel network India',
      'angel investor community',
      'angel investing in tier 2 cities',
      'angel investor platform',
      'startup funding India',
      'early stage investors India',
      'angel network software',
      'angel community platform',
      'startup data room',
      'incubator and accelerator software',
      'deal flow management',
      'startup mentor network',
      'NestLens',
      'Orbit',
      'Ascent',
      'Avlokan',
      'LabelNest',
    ],
    social: `India's next great companies are not only being built in the big metros. Today we are announcing how we help fix that.

NestLens, the private markets platform built by LabelNest, has partnered with an angel network designed as a community of communities. The goal: angel communities in 50 cities, all on one playbook, all running on NestLens. The first community is already live.

Every community runs on the same four NestLens products:
• Avlokan: the network's main directory, to find startups, investors and the wider ecosystem
• Orbit: applications, transparent weighted scoring, evaluation rounds, shortlists and cohorts
• Ascent: the founder's data room and the community's deal flow board, with a readiness score and diligence prep
• Connect: the NestLens mentor network, so every startup can reach experienced mentors

A founder applying in the twentieth city gets the same process and the same rigour as a founder in the first. An angel can trust how a startup from another community was screened and prepared. And every new city starts on day one with a process that already works.

NestLens is not just another SaaS. It is the playground where angel communities, incubators, accelerators, funds and founders all play by the same rules.

Read the full announcement: ${SITE_URL}/announcements/nestlens-angel-network-50-cities

#AngelInvesting #AngelNetwork #StartupIndia #EarlyStageInvesting #NestLens #LabelNest #Orbit #Ascent #Avlokan #VentureCapital #Founders #PrivateMarkets`,
    body: [
      { t: 'lead', text: 'India’s next great companies are not only being built in the big metros. They are being built in cities where capital is thin, investor networks are informal, and a good founder can go years without meeting the right angel. NestLens, the private markets platform built by LabelNest, has partnered with an angel network designed as a community of communities, to change that one city at a time.' },
      {
        t: 'facts',
        items: [
          { label: 'Goal', value: 'Angel communities in 50 cities' },
          { label: 'Live today', value: '1 community' },
          { label: 'Operations', value: 'Orbit and Ascent, with the Ascent deal flow board' },
          { label: 'Main directory', value: 'Avlokan, shared by the whole network' },
          { label: 'Mentors', value: 'The NestLens mentor network, through Connect' },
        ],
      },
      { t: 'p', text: 'The network’s goal is angel communities in 50 cities, all playing by one playbook, all running on NestLens. The first community is already live. Every community in the network runs its operations on Orbit and Ascent, tracks its deal flow on the Ascent deal flow board, brings in mentors through Connect, and uses Avlokan as its main directory. Same tools, same process, same standard, from the first city to the fiftieth.' },
      { t: 'quote', text: 'A great founder should not need to live in a metro to meet the right angel. We built this network so that every city can back its own founders, on a playbook that already works, and on a platform that is ready from day one.', name: 'Ankit Kumar Suman', role: 'Founder and Director, LabelNest India Private Limited' },
      { t: 'h2', text: 'Why city angel communities matter' },
      { t: 'p', text: 'A city angel community puts local capital, local knowledge and local founders in the same room. That one change helps three groups at once.' },
      {
        t: 'cards',
        items: [
          { title: 'Founders', text: 'Capital close to home, from investors who understand their market and their customers. A clear, structured path to a decision, instead of cold emails into the void.' },
          { title: 'Investors', text: 'Curated deal flow from their own city, startups that arrive prepared, and peers to diligence and co-invest with. Angels who are new to startup investing learn by doing, alongside people they trust.' },
          { title: 'Cities', text: 'Startups that grow where they started, jobs that stay local, and local wealth backing local businesses. Talent no longer has to leave to build something.' },
        ],
      },
      { t: 'p', text: 'A single community helps one city. A network of communities on a shared playbook lets the best founders from any city reach investors across all of them.' },
      { t: 'h2', text: 'The partnership: 50 cities, one playbook' },
      { t: 'p', text: 'Each community is local and independent. What they share is the playbook, and the platform it runs on.' },
      {
        t: 'ul',
        items: [
          'One process for every founder. A founder applying in the twentieth city gets the same process and the same rigour as a founder in the first.',
          'Trust across communities. An angel can look at a startup from another community and trust how it was screened and prepared.',
          'A running start for every new city. Each new community begins on day one with a process that already works, instead of building one from scratch.',
        ],
      },
      { t: 'p', text: 'NestLens is the partner that makes the playbook real. The playbook says how a community should run. NestLens is where it actually runs.' },
      { t: 'quote', text: 'We exist to back early founders from Jharkhand and Bihar, and to keep the jobs they create close to home. NestLens gives us the rails to do it properly: every application gets a clear answer, every startup arrives with a data room, and every decision is made on substance, on one deal flow board.', name: 'Community Head', role: 'Ghar ke Angels, the first community in the network' },
      { t: 'h2', text: 'How every community runs on NestLens' },
      { t: 'p', text: 'Every community in the network uses the same four NestLens products. Together they cover the whole journey, from finding a startup to mentoring it and reaching an investor’s decision.' },
      {
        t: 'cards',
        items: [
          { title: 'Avlokan', text: 'The network’s main directory. Communities use it to find and source startups, investors and the wider ecosystem, all from one shared view.' },
          { title: 'Orbit', text: 'Runs the community’s operations: applications, transparent weighted scoring, evaluation rounds, shortlists and cohorts, in one pipeline.' },
          { title: 'Ascent', text: 'The founder’s data room and the community’s deal flow board. Pitch deck, numbers and documents in one structured place, with a readiness score and diligence prep. Angels follow every startup on the Ascent deal flow board, so they decide on substance.' },
          { title: 'Connect', text: 'The NestLens mentor network. Communities bring experienced mentors to their startups through Connect, so founders are guided as well as funded.' },
        ],
      },
      { t: 'h3', text: 'A startup’s path through any community looks the same' },
      {
        t: 'steps',
        items: [
          { label: 'Step 1', title: 'Source or apply', bullets: ['The community sources the startup through Avlokan, or the founder applies through Orbit.'] },
          { label: 'Step 2', title: 'Screen and score', bullets: ['Orbit screens and scores the application, and moves the best ones forward.'] },
          { label: 'Step 3', title: 'Build the data room', bullets: ['The founder builds a structured data room in Ascent.'] },
          { label: 'Step 4', title: 'Get mentored', bullets: ['Experienced mentors from the NestLens mentor network, reached through Connect, guide the founder.'] },
          { label: 'Step 5', title: 'Decide on the deal flow board', bullets: ['Angels follow each startup on the Ascent deal flow board, review a prepared company and decide, individually or together.'] },
        ],
      },
      { t: 'p', text: 'No spreadsheets passed around on WhatsApp. No decks lost in inboxes. Every deal moves on the same rails.' },
      { t: 'h2', text: 'NestLens is the playground, not just another SaaS' },
      { t: 'p', text: 'Most software sells a login and leaves you to figure out the rest. NestLens is built differently. It is the ground where angel communities, incubators, accelerators, funds and founders all play, by the same rules.' },
      {
        t: 'cards',
        items: [
          { title: 'One ground, not ten tools', text: 'Sourcing, screening, data rooms and the directory live in one place. Nobody stitches together forms, spreadsheets and shared folders.' },
          { title: 'Shared rules of the game', text: 'Every institution on NestLens works the same way, so a startup prepared in one place is understood everywhere else.' },
          { title: 'Built for every city', text: 'A brand new community in a small city gets the same infrastructure as an established network in a metro, from day one.' },
          { title: 'Better as the network grows', text: 'Every new community that joins the playbook makes the network more valuable for the ones already in it.' },
        ],
      },
      { t: 'p', text: 'That is why this network chose NestLens. Not as a vendor, but as the place where it plays. If you run an institution that backs early stage founders, this is the playground you should be playing in.' },
      { t: 'h2', text: 'Bring your city, institution or startup to the network' },
      { t: 'p', text: 'The network is growing city by city, and there is room for the people who will build it.' },
      {
        t: 'ul',
        items: [
          'Angels and community builders: want an angel community in your city, on a playbook that already works? Register your interest.',
          'Incubators, accelerators and funds: run your programmes and your deal flow on the same ground as the network. Book a NestLens demo.',
          'Founders: get your company ready for investors with an Ascent data room.',
        ],
      },
      { t: 'h2', text: 'About NestLens and LabelNest' },
      { t: 'p', text: 'NestLens is the private markets platform built by LabelNest India Private Limited. It brings together Avlokan (directory and data), Orbit (programme operations), Ascent (founder data rooms and readiness), Command (fund operations), Connect (investor theses and mentors) and Exchange (data marketplace) on one platform, built for use in India and around the world.' },
      { t: 'p', text: 'Ankit Kumar Suman, Founder and Director, LabelNest India Private Limited.' },
    ],
    cta: { title: 'Bring your city to the network', text: 'Book a NestLens demo to see Avlokan, Orbit and Ascent working together, or write to us about starting a community in your city.', label: 'Book a NestLens demo', href: 'https://nestlens.labelnest.in' },
  },
  {
    slug: 'nestlens-connect-ai',
    title: 'NestLens now works inside your AI assistant: 92 tools, read only, shaped by your plan',
    summary:
      'Ask your assistant about your fund, programmes, data room and the Atlas market data in plain English, and get the answer from NestLens. We started with 47 tools, tested them against real questions in three assistants, and now offer 92. Read only, no contact details, removable any time.',
    date: '2026-12-11',
    tag: 'Product',
    readTime: '5 min read',
    social: `We started with 47 tools. We tested them hard. Today there are 92.

NestLens now works with the AI assistants you already use, built on MCP, the open standard, and tested in Claude, ChatGPT and Gemini. Connect once, sign in with your NestLens login, and ask in plain English:

• "Summarise my fund and tell me what needs attention." (Command)
• "Find seed funds in India and compare three side by side." (Atlas)
• "What will investors ask us, and what is still missing?" (Ascent)
• "Which startup milestones are overdue?" (Orbit)

Read only: it cannot change anything. It follows your plan and your role, never shares contact details, and asks before anything that costs credits.

See it work and connect your assistant: ${SITE_URL}/announcements/nestlens-connect-ai
Setup for each assistant: https://nestlens.labelnest.in/connect-ai

#NestLens #Claude #ChatGPT #Gemini #PrivateMarkets #VentureCapital #FundManagers #Founders #AI #MCP`,
    // The page itself is a designed layout (src/components/NestLensConnectLaunch.tsx); this body is the plain-text version for search and previews.
    body: [
      { t: 'lead', text: 'NestLens now works with the AI assistants you already use, tested in Claude, ChatGPT and Gemini. Connect it once, sign in with your NestLens login, and ask about your fund, programmes, data room and the Atlas market data in plain English. 92 tools, read only, shaped by your plan.' },
    ],
    cta: { title: 'Connect your assistant', text: 'Add NestLens to Claude, ChatGPT or Gemini in about three minutes.', label: 'Open the setup page', href: 'https://nestlens.labelnest.in/connect-ai' },
  },
  {
    slug: 'labelnest-sst-strategic-partnership',
    title: 'LabelNest and Soft Skill Technology partner to help founders build and get investor ready',
    summary:
      'LabelNest and Soft Skill Technology sign a strategic partnership: technology roadmaps, MVPs and Fractional CTO advice with investor-ready data rooms and readiness support for startups.',
    date: '2026-12-14',
    tag: 'Strategic Partnership',
    readTime: '4 min read',
    social: `LabelNest and Soft Skill Technology (SST) have signed a strategic partnership to help founders build and get investor ready.

SST brings technology: roadmaps, MVP development and Fractional CTO advisory.
LabelNest brings investment readiness: investor-ready data rooms, readiness scoring and ecosystem connections through NestLens.

Together we will introduce founders and incubators to the right help at the right stage, from building the product to preparing for investors. Introductions happen only with the consent of the person being introduced.

Read more: ${SITE_URL}/announcements/labelnest-sst-strategic-partnership

#StrategicPartnership #LabelNest #SST #StartupEcosystem #VentureTechnology #StartupGrowth`,
    body: [
      { t: 'lead', text: 'Bengaluru and Nagpur, 14 December 2026. LabelNest India Private Limited and Soft Skill Technology (OPC) Private Limited (SST) have signed a strategic partnership to support startups, founders, incubators and the wider entrepreneurial ecosystem.' },
      { t: 'quote', text: 'As a Venture Technology Partner, our mandate at Soft Skill Technology (SST) is to eliminate technical blind spots before they become fundraising roadblocks. Joining forces with LabelNest unites hands-on product architecture and scaling with structured investor readiness raising the bar for how early-stage ventures prepare for capital.', name: 'Ritesh Selote', role: 'Founder & CEO, Soft Skill Technology' },
      { t: 'facts', items: [{ label: 'Partners', value: 'LabelNest and Soft Skill Technology' }, { label: 'Focus', value: 'Build the product, then get investor ready' }, { label: 'Based in', value: 'Bengaluru and Nagpur' }, { label: 'Principle', value: 'Introductions only with consent' }] },
      { t: 'p', text: 'SST brings technology: roadmaps, MVP development and Fractional CTO advisory. LabelNest brings investment readiness: investor-ready data rooms, readiness scoring and ecosystem connections through its NestLens platform. Together, the two companies will introduce founders and incubators to the right help at the right stage, from building the product to preparing for investors.' },
      { t: 'h2', text: 'One journey, two specialists' },
      { t: 'p', text: 'Technical gaps often show up late, in diligence, when they are most expensive. The partnership puts the right help in front of founders earlier, from the first roadmap to the first investor conversation.' },
      {
        t: 'steps',
        items: [
          { label: 'Build', title: 'Technology that can scale', bullets: ['SST validates the architecture, plans the roadmap and builds from MVP to scale.', 'Fractional CTO advisory gives founders a senior technical voice without a full-time hire.'] },
          { label: 'Prepare', title: 'Investor-ready information', bullets: ['LabelNest helps founders build a structured, investor-ready data room and a readiness score through Ascent.', 'Gaps are visible and tracked before an investor finds them.'] },
          { label: 'Connect', title: 'The right people at the right stage', bullets: ['Connections with relevant investors and ecosystem stakeholders, where appropriate.', 'Networking, partnership opportunities and programme participation.'] },
        ],
      },
      { t: 'quote', text: 'Startups need more than just access to technology or networks; they need the right enablers at every stage of their journey. This partnership brings together technology execution and ecosystem access to help founders move from vision to scalable ventures.', name: 'Suganya Gautam', role: 'Led this partnership at LabelNest' },
      { t: 'h2', text: 'What the partnership covers' },
      { t: 'p', text: "Each company supports the other's startup network, subject to service terms and availability." },
      { t: 'h3', text: 'SST supports with' },
      { t: 'pillars', items: [
        { tag: 'Diligence', title: 'Technical due diligence', text: 'Technology assessments that show where a product stands before investors ask.' },
        { tag: 'Product', title: 'Product development and consulting', text: 'Technology consulting and product development for early-stage ventures.' },
        { tag: 'Roadmap', title: 'Roadmap planning and execution', text: 'Technology roadmap planning, with support through execution.' },
        { tag: 'Advisory', title: 'Fractional CTO services', text: 'Technical advisory from a senior technology leader, on a fractional basis.' },
        { tag: 'Learning', title: 'Workshops and mentoring', text: 'Technical workshops and mentoring sessions for startups and incubators.' },
      ] },
      { t: 'h3', text: 'LabelNest supports with' },
      { t: 'pillars', items: [
        { tag: 'NestLens', title: 'Access to Ascent, Connect, Atlas and Orbit', text: 'Relevant NestLens solutions for readiness, investor access, data and cohort management.' },
        { tag: 'Readiness', title: 'Fundraising-readiness support', text: 'Investor-ready data rooms and support to close gaps before fundraising.' },
        { tag: 'Investors', title: 'Relevant connections', text: 'Connections with relevant investors and ecosystem stakeholders, where appropriate.' },
        { tag: 'Network', title: 'Ecosystem networking', text: 'Networking, partnership opportunities and programme participation.' },
      ] },
      { t: 'h2', text: 'How it works' },
      { t: 'p', text: 'The partnership runs on introductions, not obligations.' },
      { t: 'pillars', items: [
        { tag: 'Introduce', title: 'Introductions where there is a fit', text: 'Each company introduces startups, founders, incubators and other organisations to the other.' },
        { tag: 'Consent', title: 'Consent first', text: 'Introductions go ahead only with the consent of the person or company being introduced.' },
        { tag: 'Direct', title: 'Direct engagements', text: 'Scope, pricing and delivery for any project are agreed directly between the service provider and the startup or incubator.' },
        { tag: 'Honest', title: 'No guarantees', text: 'Neither company guarantees that an introduction leads to a sale, engagement or investment.' },
      ] },
      { t: 'h2', text: 'Who it is for' },
      { t: 'pillars', items: [
        { tag: 'Founders', title: 'Building a product and preparing for investors', text: 'Founders who need help building a product or getting ready for investors.' },
        { tag: 'Incubators', title: 'Programmes that want more for their startups', text: 'Incubators and programmes that want technology support and readiness tools for their startups.' },
        { tag: 'Investors', title: 'Prepared, well-documented startups', text: 'Investors and venture networks who want to see startups that are prepared and well documented.' },
      ] },
      { t: 'h2', text: 'About Soft Skill Technology (SST)' },
      { t: 'p', text: 'SST bridges the gap between ambitious startup vision and scalable technology execution. As a dedicated Venture Technology Partner for founders, incubators and venture networks, SST delivers strategic technology roadmaps, architecture validation, MVP-to-scale engineering and Fractional CTO advisory. It helps turn early-stage concepts into market-ready, fundable ventures. SST is based in Nagpur, Maharashtra.' },
      { t: 'h2', text: 'About LabelNest and NestLens' },
      { t: 'p', text: 'LabelNest India Private Limited, based in Bengaluru, builds data and software for the private capital ecosystem in India. Its NestLens platform brings founders, investors and ecosystem builders onto one source of structured information. LabelNest works with incubators and their portfolio startups, and with fund managers and investors.' },
      { t: 'pillars', items: [
        { tag: 'Ascent', title: 'Investment readiness for startups', text: 'An investor-ready data room and a readiness score.' },
        { tag: 'Connect', title: 'Reaching investors', text: 'A way for startups to reach relevant investors and ecosystem stakeholders.' },
        { tag: 'Atlas', title: 'Data on private capital', text: 'A database of funds, limited partners and ecosystem builders.' },
        { tag: 'Orbit', title: 'Cohort management', text: 'Tools for incubators and programmes.' },
      ] },
      { t: 'h2', text: 'Get in touch' },
      { t: 'p', text: 'Founders, incubators and investors who want to know how this works can write to either company.' },
      { t: 'contact', title: 'Find out more', items: [{ label: 'Ritesh Selote, Soft Skill Technology', value: 'ritesh@sstamdt.com', href: 'mailto:ritesh@sstamdt.com' }, { label: 'LabelNest', value: 'ankit@labelnest.in', href: 'mailto:ankit@labelnest.in' }] },
    ],
    cta: { title: 'Meet our partners', text: 'See SST and the other organisations LabelNest builds with.', label: 'Partners and clients', href: '/partners-and-clients/soft-skill-technology' },
  },
  {
    slug: 'atlas-what-you-can-do',
    title: 'Atlas is open for business: private markets intelligence, built around the job you need done',
    summary:
      'Atlas is ready for customers. Find who may back your fund and how to reach them, see companies before the round, and get a sourced answer to a plain-English question. Plans start at $1,800 a year, and every fact carries its source.',
    date: '2026-12-01',
    tag: 'Launch',
    readTime: '6 min read',
    social: `You have seen the applications. You have not seen the data. Now it goes to market.

Atlas is open for business.

Most databases tell you how much they hold. We would rather tell you what you can do with it:
• Find capital providers by strategy, geography and size, and see the path to reach them
• Set your thesis once and see companies, before the round, with their fit already shown
• Ask a question in plain English and get a report where every figure has its source

Behind it sit 310,000+ firms, companies and people, and 7 million+ source records. Every fact carries where it came from.

What it offers, the screens and the plans: ${SITE_URL}/announcements/atlas-what-you-can-do

#PrivateMarkets #VentureCapital #PrivateEquity #FundManagers #LimitedPartners #FundraisingStrategy #DealSourcing #InvestmentResearch #MarketIntelligence #AlternativeInvestments #IndianStartups #Founders #FinTech`,
    // The page itself is a designed layout (src/components/AtlasLaunch.tsx); this body is the plain-text version for search and previews.
    body: [
      { t: 'lead', text: 'A year of building. Today Atlas is open for business: private markets intelligence built around the job you need done. Raise a fund, find deals before the round, and research a market, with every fact carrying its source.' },
    ],
  },
  {
    slug: 'strategic-technology-product-growth-partnership',
    title: 'LabelNest announces a Strategic Partnership with a Stealth Company',
    summary:
      'LabelNest is partnering with an emerging venture building across Education, Healthcare and Financial Services, with a longer-term ambition to expand into Investment Banking and Private Markets. LabelNest contributes product development, technology infrastructure, sales execution and channel distribution.',
    date: '2026-11-08',
    tag: 'Partnership',
    readTime: '7 min read',
    social: `LabelNest announces a Strategic Partnership with a Stealth Company

LabelNest is entering a strategic partnership with an emerging venture building across Education, Healthcare and Financial Services, with a longer-term ambition to expand into Investment Banking and Private Markets.

As its Strategic Technology, Product & Growth Partner, LabelNest will lead technology development, product engineering, platform infrastructure, sales enablement and channel distribution.

Anyone can build an isolated ERP. What is hard to replicate is a connected ecosystem with deep logic underneath it: shared identity and access, data that carries its meaning across products, and workflows that hand off from one product to the next. That is what the venture builds on.

The collaboration will also draw on LabelNest's technology ecosystem:

• Command: fund management, investment operations and portfolio intelligence
• Ascent: capital readiness, digital data rooms, due diligence and fundraising infrastructure
• Atlas: private market intelligence, investor discovery and institutional research
• NestHR: workforce management and HR operations

Through a revenue-sharing partnership, both teams aim to build, commercialise and scale technology-led businesses across multiple sectors.

Building together. Growing together.

#LabelNest #StrategicPartnership #SaaS #FinTech #InvestmentBanking #PrivateMarkets`,
    body: [
      {
        t: 'lead',
        text: 'LabelNest is partnering with an emerging venture to build technology-led businesses across Education, Healthcare and Financial Services, with a longer-term ambition to reach investment banking and private markets. Anyone can write an isolated ERP; the advantage here is the connected LabelNest ecosystem underneath it.',
      },
      {
        t: 'facts',
        items: [
          { label: 'LabelNest’s role', value: 'Strategic Technology, Product & Growth Partner' },
          { label: 'The venture', value: 'Business vision and sector expansion' },
          { label: 'Starting with', value: 'SaaS for Education, Healthcare and institutions' },
          { label: 'Commercial model', value: 'Shared growth, through revenue sharing' },
        ],
      },

      { t: 'h2', text: 'The partnership at a glance' },
      {
        t: 'ul',
        items: [
          'The venture is building a diversified business across institutional technology, financial services and investment banking.',
          'It enters the market first through SaaS products for schools, coaching centres, hospitals and institutional management.',
          'LabelNest provides the technology, product engineering, sales execution and channel distribution.',
          'Both teams share in the growth: this is a revenue-sharing partnership, not a conventional vendor arrangement.',
          'The edge is the connected LabelNest ecosystem underneath: anyone can build an isolated ERP, few can replicate the deep logic that links products together.',
        ],
      },

      { t: 'h2', text: 'Why a connected ecosystem, not an isolated ERP' },
      {
        t: 'p',
        text: 'Writing a school, coaching-centre or hospital ERP is the easy part. Many teams can build one, and an isolated product is just as easy for someone else to copy. What is hard to replicate is a connected ecosystem with deep logic running underneath: shared identity and access, data that means the same thing in every product, and workflows that hand off from one product to the next.',
      },
      {
        t: 'p',
        text: 'That is what LabelNest has spent its time building, and it is what the venture gets from day one.',
      },
      {
        t: 'compare',
        left: {
          title: 'An isolated ERP',
          bullets: [
            'One product, one database, one use case',
            'Every module is a silo; data is entered and rarely used again',
            'Each new sector means starting from scratch',
            'Access control, billing and reporting rebuilt for every product',
            'Easy for a competitor to copy',
          ],
        },
        right: {
          title: 'A connected ecosystem',
          bullets: [
            'One shared foundation for identity, roles, tenant isolation, subscriptions and reporting',
            'Data carries its meaning, source and permissions from product to product',
            'A new vertical starts on working infrastructure, not a blank page',
            'Sales, workforce, capital and intelligence tools plug into the same base',
            'The value is in the connections, which are slow and costly to copy',
          ],
        },
      },
      { t: 'h3', text: 'How the pieces connect' },
      {
        t: 'cards',
        items: [
          {
            title: 'Intelligence feeds decisions',
            text: 'Atlas to Command',
            bullets: ['Reviewed data on funds, companies and people feeds fund pipelines and diligence, with its source attached'],
          },
          {
            title: 'Readiness meets capital',
            text: 'Ascent to Command',
            bullets: ['A founder’s data room, built once, can be shared with the fund evaluating them, only with the founder’s consent'],
          },
          {
            title: 'People and partners',
            text: 'Connect',
            bullets: ['Mentors, audit partners and fund scouting are reached from the same workspace, not through a separate tool'],
          },
          {
            title: 'One workforce layer',
            text: 'NestHR',
            bullets: ['Staff, city leads and sales associates are managed on the same base as the products they sell and support'],
          },
        ],
      },
      {
        t: 'p',
        text: 'For the venture, this means the school and hospital products are not stand-alone software. They sit on the same engineering, security and commercial base that powers LabelNest’s own platform, and they can grow into capital markets and fund operations without a rebuild.',
      },

      { t: 'h2', text: 'Where the venture starts' },
      { t: 'p', text: 'Three SaaS verticals form the initial market entry.' },
      {
        t: 'cards',
        items: [
          {
            title: 'Education technology',
            bullets: [
              'School Management ERP',
              'Coaching Centre Management ERP',
              'Admissions, attendance, fees, students and faculty',
              'Institutional administration and reporting',
            ],
          },
          {
            title: 'Healthcare technology',
            bullets: [
              'Hospital Management ERP',
              'Patient registration and administration',
              'Appointments, billing, pharmacy and inventory',
              'Operational reporting for hospital administrators',
            ],
          },
          {
            title: 'Financial services',
            bullets: [
              'Technology and operational infrastructure for financial institutions',
              'Investment and institutional workflow solutions',
              'Expansion into financial services and investment banking over time',
            ],
          },
        ],
      },
      {
        t: 'p',
        text: 'The first focus is smaller cities and underserved institutional markets: affordable subscriptions, regional-language access and a distributed sales network.',
      },

      { t: 'h2', text: 'What LabelNest brings' },
      {
        t: 'cards',
        items: [
          {
            title: 'Technology and product',
            bullets: [
              'Product architecture and technical strategy',
              'UI/UX design and engineering',
              'Web and mobile applications',
              'Backend, databases and APIs',
              'Security, access management and tenant isolation',
              'Cloud deployment, upgrades, integrations and support',
            ],
          },
          {
            title: 'Sales and commercial growth',
            bullets: [
              'Go-to-market strategy and sales enablement',
              'Institutional customer acquisition',
              'Sales process, CRM and pipeline management',
              'Pricing and subscription infrastructure',
              'Channel partnerships and strategic alliances',
              'Performance tracking and commercial reporting',
            ],
          },
          {
            title: 'Distribution network',
            bullets: [
              'Student sales associates',
              'City-level sales leadership and regional expansion',
              'Training, certification and enablement',
              'Lead management and customer attribution',
              'Commission tracking and channel performance',
            ],
          },
          {
            title: 'Ecosystem integration',
            text: 'Selected LabelNest products support the venture’s operations and future expansion: Command, Ascent, Atlas and NestHR.',
          },
        ],
      },

      { t: 'h2', text: 'Powered by the LabelNest ecosystem' },
      { t: 'p', text: 'These capabilities are planned for the venture as it grows. Each is intended to serve a specific part of the business.' },
      {
        t: 'cards',
        items: [
          {
            title: 'Command',
            text: 'Fund and investment management',
            bullets: [
              'Fund administration and operational workflows',
              'Investment pipeline and deal tracking',
              'Capital deployment and investment monitoring',
              'Portfolio company management',
              'Fund performance and portfolio reporting',
              'Investor and stakeholder management',
            ],
          },
          {
            title: 'Ascent',
            text: 'Capital readiness and deal infrastructure',
            bullets: [
              'Structured startup profiles and company intelligence',
              'Digital data rooms and document management',
              'Fundraising documentation and due diligence workflows',
              'Investor discovery and investor-fit intelligence',
              'Capital readiness assessments',
              'Grant and funding opportunity discovery',
            ],
          },
          {
            title: 'Atlas',
            text: 'Private market intelligence',
            bullets: [
              'General Partner and fund intelligence',
              'Limited Partner and investor profiles',
              'Private and portfolio company intelligence',
              'Deal and transaction research',
              'Investment firm and service provider discovery',
              'Market mapping and sector intelligence',
            ],
          },
          {
            title: 'NestHR',
            text: 'Workforce and HR management',
            bullets: [
              'Employee lifecycle management',
              'Recruitment and onboarding',
              'Attendance, leave and employee records',
              'HR administration and reporting',
              'Workforce operations across locations and teams',
            ],
          },
        ],
      },

      { t: 'h2', text: 'The roadmap' },
      { t: 'p', text: 'The partnership is envisioned in four phases, each starting only once the one before has proven itself.' },
      {
        t: 'steps',
        items: [
          {
            label: 'Phase 1',
            title: 'Establish and enter the market',
            bullets: [
              'Develop the three initial ERP products',
              'Set product identity, positioning and pricing',
              'Launch institutional pilots',
              'Build the first customer acquisition process and city-level sales network',
              'Deploy NestHR for workforce operations',
            ],
          },
          {
            label: 'Phase 2',
            title: 'Commercialise and expand distribution',
            bullets: [
              'Expand across Tier 2 and Tier 3 markets',
              'Build regional sales teams and channel partnerships',
              'Improve onboarding and retention',
              'Scale subscription revenue',
            ],
          },
          {
            label: 'Phase 3',
            title: 'Build financial services infrastructure',
            bullets: [
              'Use Ascent for data rooms, fundraising and due diligence',
              'Introduce Atlas for private market intelligence and investor discovery',
              'Integrate Command for fund operations and investment management',
              'Develop institutional relationships and transaction workflows',
            ],
          },
          {
            label: 'Phase 4',
            title: 'Investment banking and broader financial services',
            bullets: [
              'Put the required business, operational and regulatory structures in place',
              'Explore investment banking and capital markets opportunities',
              'Build institutional deal sourcing and research capabilities',
              'Use Command, Atlas and Ascent across relevant activities',
            ],
          },
        ],
      },
      {
        t: 'note',
        text: 'Every phase depends on commercial validation, product readiness and applicable regulatory requirements. Investment banking and financial advisory activities may need specific permissions and structures. They are future ambitions: neither party is stated to be authorised to provide regulated services.',
      },

      { t: 'h2', text: 'How we will work together' },
      { t: 'p', text: 'The collaboration is built on shared growth. Both parties will agree, in definitive agreements:' },
      {
        t: 'ul',
        items: [
          'Revenue participation across agreed products and services',
          'Development and operating cost responsibilities',
          'Customer acquisition and sales responsibilities',
          'Product ownership, intellectual property and licensing',
          'Onboarding, support and service responsibilities',
          'Commercial reporting and revenue reconciliation',
          'Future expansion and integration arrangements',
        ],
      },

      { t: 'h2', text: 'The long-term vision' },
      {
        t: 'p',
        text: 'The venture brings the business vision, sector relationships and market development. LabelNest brings the technology backbone, product engineering, commercial enablement and distribution. Together, the aim is scalable SaaS businesses, strong institutional relationships and, step by step, capability across financial services and private markets, all on a connected base that an isolated product cannot match.',
      },
      {
        t: 'p',
        text: 'This is a long-term commitment to building businesses together, not a software project. Building together. Growing together.',
      },
    ],
  },
]

export function getAnnouncement(slug: string): Announcement | undefined {
  return ANNOUNCEMENTS.find((a) => a.slug === slug)
}

export function announcementUrl(slug: string): string {
  return `${SITE_URL}/announcements/${slug}`
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })
}
