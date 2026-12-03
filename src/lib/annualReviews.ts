// The LabelNest Annual Review: one permanent page per year, every December.
//
// Rules this file enforces by type:
//  - every year has the same sections (SECTIONS), even when a section is thin;
//  - every year shows the same "at a glance" rows (METRIC_KEYS), a missing value
//    renders as "Not recorded this year" instead of disappearing;
//  - product status uses one fixed vocabulary (ProductStatus);
//  - numbers are FROZEN at publication with an as-of date: never read live.
//
// States:
//  - 'published'    public, in the sitemap;
//  - 'in-progress'  public, the headings are visible, content is a promise;
//  - 'draft'        shown on Vercel previews only (VERCEL_ENV !== 'production'),
//                   404 in production, not in the sitemap. Flip to 'published'
//                   once the founder's letter, the team's words and the numbers
//                   are signed off.

export type ReviewState = 'published' | 'in-progress' | 'draft'
export type ProductStatus = 'Completed' | 'Live' | 'Paused' | 'Experimental'

export const SECTIONS = [
  { id: 'letter', slug: 'foundersletter', n: '01', title: "Founder's letter" },
  { id: 'glance', slug: 'glance', n: '02', title: 'Year at a glance' },
  { id: 'products', slug: 'products', n: '03', title: 'Products built and evolved' },
  { id: 'data', slug: 'data', n: '04', title: 'Data and infrastructure milestones' },
  { id: 'people', slug: 'people', n: '05', title: 'Team and people milestones' },
  { id: 'lessons', slug: 'lessons', n: '06', title: 'Experiments, failures and lessons' },
  { id: 'highlights', slug: 'highlights', n: '07', title: 'Highlights and achievements' },
  { id: 'next', slug: 'next', n: '08', title: "What's next" },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

export function getSectionBySlug(slug: string) {
  return SECTIONS.find((x) => x.slug === slug)
}

// Each section has its own permanent page: /annual-review/<year>/<section slug>.
export function sectionPath(year: string, id: SectionId): string {
  const sec = SECTIONS.find((x) => x.id === id)!
  return `/annual-review/${year}/${sec.slug}`
}

// Reference links: existing LabelNest pages that give background for each section.
// The set is the same every year so the pages stay comparable. Internal paths are site routes; full URLs are other LabelNest hosts.
export const SECTION_LINKS: Record<SectionId, { label: string; href: string }[]> = {
  letter: [{ label: 'Meet the founder', href: '/about/ankit' }, { label: 'About LabelNest', href: '/about' }],
  glance: [{ label: 'Explore Atlas, the live data', href: 'https://atlas.labelnest.in' }, { label: 'See plans and pricing', href: '/nestlens/pricing' }],
  products: [{ label: 'Command', href: '/nestlens/command' }, { label: 'Ascent', href: '/nestlens/capital' }, { label: 'Atlas', href: '/announcements/atlas-what-you-can-do' }, { label: 'Connect', href: '/nestlens/connect' }, { label: 'Orbit', href: '/nestlens/orbit' }],
  data: [{ label: 'Research reports', href: '/reports' }, { label: 'Read Volume 1: India\'s AIF universe', href: 'https://atlas.labelnest.in/observatory/india-aif-universe-vol-1' }, { label: 'The Observatory', href: '/nestlens/intelligence/observatory' }, { label: 'How it all connects', href: '/ecosystem' }],
  people: [{ label: 'Meet the team', href: '/team' }, { label: 'Open roles', href: '/careers' }],
  lessons: [{ label: 'All announcements', href: '/announcements' }, { label: 'Demos and guides', href: '/demo' }],
  highlights: [{ label: 'The Atlas launch', href: '/announcements/atlas-what-you-can-do' }, { label: 'Briefings', href: '/briefings' }],
  next: [{ label: 'Partner with us', href: '/partners' }, { label: 'Book a demo', href: '/demo' }, { label: 'Talk to us', href: '/contact' }],
}

// The same rows every year, in this order.
export const METRIC_KEYS = [
  { key: 'funds', label: 'Investment funds' },
  { key: 'managers', label: 'Capital managers' },
  { key: 'providers', label: 'Capital providers' },
  { key: 'companies', label: 'Capital seekers (companies)' },
  { key: 'people', label: 'People' },
  { key: 'events', label: 'Events' },
  { key: 'facts', label: 'Sourced facts' },
  { key: 'sources', label: 'Distinct source pages' },
  { key: 'relationships', label: 'Relationships mapped' },
  { key: 'products', label: 'Products live' },
] as const

export type MetricKey = (typeof METRIC_KEYS)[number]['key']

export interface Item { title: string; text: string; figure?: string; figureLabel?: string }

export type JourneyKind = 'built' | 'live' | 'pivot' | 'paused' | 'experiment'
export interface JourneyStep { name: string; note: string; kind: JourneyKind }
export interface ChapterInset { title: string; items: { name: string; note?: string; hard?: boolean }[]; foot?: string }
export interface LetterChapter { heading: string; paragraphs: string[]; pull?: string; inset?: ChapterInset }
export interface Product { name: string; status: ProductStatus; text: string; href?: string; parent?: string; icp?: string }
export interface Engine { name: string; line: string; intro: string; today?: string[]; goals: { title: string; text: string }[]; vision?: string; href?: string }
export interface ReviewCharts {
  entities: { label: string; value: number }[]
  layers: { label: string; reach: number }[] // typical entity (median), cumulative
  layersNote: string
  sources: { label: string; share: number }[] // shares sum to 100
}

export function letterParagraphs(letter: { chapters: LetterChapter[] }): string[] {
  return letter.chapters.flatMap((c) => c.paragraphs)
}

export interface AnnualReview {
  slug: string // 'year-1', the permanent URL segment
  edition: string // 'Year One'
  title: string // 'The Foundation Year'
  tagline: string
  state: ReviewState
  published?: string // YYYY-MM-DD, set when state becomes 'published'
  asOf?: string // date the numbers were frozen, shown next to them
  letter?: { chapters: LetterChapter[]; signature: string }
  journey?: JourneyStep[]
  charts?: ReviewCharts
  // Pull-quotes shown under the letter. Added by the founder; omit until then.
  quotes?: { text: string; by: string; credit?: string; top?: boolean }[]
  metrics: Partial<Record<MetricKey, { value: string; note?: string }>>
  // what it takes to run the data and the products: DataNest, code, people. Optional.
  behind?: { value: string; label: string; note?: string }[]
  products: Product[]
  // The internal engines behind the products (DataNest, NestIntel, GrowthOS). Optional.
  engines?: Engine[]
  data: Item[]
  people: Item[]
  // The team's own words, shown inside "Team and people milestones" under the milestones.
  // Each person's thought, in their own voice, with their role.
  team: { name: string; role: string; text: string }[]
  lessons: Item[]
  highlights: Item[]
  next: Item[]
  // Honest footnote shown under the numbers (definitions, what is not claimed).
  definitions?: string[]
}

export const ANNUAL_REVIEWS: AnnualReview[] = [
  {
    slug: 'year-2',
    edition: 'Year 2 · January to December 2027',
    title: 'The Growth Year',
    tagline: 'What we take to market: customers, adoption, partnerships and expansion.',
    state: 'in-progress',
    metrics: {},
    products: [],
    data: [],
    people: [],
    team: [],
    lessons: [],
    highlights: [],
    next: [],
  },
  {
    slug: 'year-1',
    edition: 'Year 1 · December 2025 to December 2026',
    title: 'The Foundation Year',
    tagline: 'What we built, our datasets, products, experiments, people and lessons.',
    state: 'published',
    published: '2026-12-02',
    asOf: '2 December 2026',
    letter: {
      chapters: [
        {
          heading: 'The conviction',
          paragraphs: [
            'A year ago we had one conviction and almost nothing else. The demand is there. The supply is there. Investors want better information, and the people who hold it are willing to share it. And still the market is fragmented: scattered, uneven and expensive to trust, with no system joining the two sides. Picture it: a fund manager holds the information, a researcher needs it and has five tabs open, and neither knows the other is looking. Our bet was that the fix is a system that structures it, not another list. We had no roadmap that would survive twelve months, and we were right about that: it did not.',
          ],
          pull: 'The demand is there. The supply is there. The market is still fragmented.',
        },
        {
          heading: 'First, we built for ourselves',
          paragraphs: [
            'The first thing we made was NestHR. We had tried third-party HR systems and were not satisfied, so we built our own. The first iteration came from Snehal and the intern batch, with Sumedha guiding what HR actually needs. It was a small, practical start, and it set the habit we kept: build the thing we ourselves need, with the people who live the problem.',
          ],
          pull: 'Build the thing we ourselves need, with the people who live the problem.',
        },
        {
          heading: 'The Exchange: early is a position',
          paragraphs: [
            'The first big idea for the market was an exchange, a Datarade for India: a place where buyers and sellers of any kind of data, from private market intelligence to AI training data, could meet at scale. India still has a gap exactly there. We were early, and we ran straight into the oldest problem in any marketplace: buyers wait for sellers, and sellers wait for buyers. The Exchange is live today. Our effort on it has reduced, and I would rather say that plainly than dress it up. Early is a position, not a verdict.',
          ],
          pull: 'Early is a position, not a verdict.',
        },
        {
          heading: 'Atlas: the system behind the data',
          paragraphs: [
            'So we went to what any marketplace needs first, and that became Atlas. After a year of building the system and the data behind it, Atlas data is now ready to be sold, and we have been taking it to ecosystem leaders, analysts, associates and the people who would actually use it. What a customer sees is data and intelligence. What I had been chasing since day one is the part they do not see: the internal mechanism, and it took six months to build. We were not building data. We were building a system that maintains data and makes it intelligent. It was a data CRM, an extraction engine, a mapper, AI agents and the governance that keeps the data trustworthy, and above all the connected layer behind them. We knew what to build; getting it right took four iterations, and the connected layer took the longest. People challenged that then and still do: surely AI can do this. I do not think it can. AI can give you an answer. Structure at scale is a different thing, and it is more than those systems are built for. Intelligent Studios and Deal Discovery grew inside Atlas along the way: Studios turns a plain-English question into a report, and Deal Discovery helps investors find companies before the round, not after it. We decided early that a database which cannot say how it knows something is just a confident rumour.',
          ],
          pull: 'We were not building data. We were building a system that maintains data and makes it intelligent.',
          inset: {
            title: 'What the six months were',
            items: [
              { name: 'Data CRM', note: 'Where the records live and are managed' },
              { name: 'Extraction engine', note: 'Reads sources and pulls the facts out' },
              { name: 'Mapper', note: 'Places each fact on the right record' },
              { name: 'AI agents', note: 'Do the repeatable research and checking work' },
              { name: 'Governance of data', note: 'Every fact keeps its source, every change keeps the old value, and whoever writes a value never reviews it' },
              { name: 'The connected layer', note: 'Joins everything into one graph. It took the longest', hard: true },
            ],
            foot: 'We knew what to build. Getting it right took four iterations.',
          },
        },
        {
          heading: 'What people said',
          paragraphs: [
            'We showed it to ecosystem leaders, analysts, associates and the people who would actually use it, and we listened more than we pitched. The reactions fell into a few groups. Most of them were useful, including the ones that stung.',
            'The people who said it was impossible did us a favour: they pointed at exactly the part that is hard. The ones who found gaps gave us a work list. The ones who compared it to existing tools were right that those tools exist, and right that they stay isolated from each other, which is the point of the connected layer. And some liked what they saw, and are still with us as the product evolves.',
          ],
          pull: 'Some said impossible. Some are still with us as we evolve.',
          inset: {
            title: 'What we heard',
            items: [
              { name: 'They liked the idea' },
              { name: 'Some said it was impossible' },
              { name: 'Some found gaps' },
              { name: 'Some compared it to existing, isolated tools' },
              { name: 'Some liked it and are still connected with us as we evolve', hard: true },
            ],
          },
        },
        {
          heading: 'Why the system is the point',
          paragraphs: [
            'Today I can say this with confidence: the NestLens ecosystem is hard to reproduce quickly, even for a very capable team, and the data is a large part of why. Data building is slow, careful work. The interface is the part you can see, and it is the easiest to imitate. A screen can be copied. A system is built, one layer at a time. What took us the year is everything behind the screen: how facts are collected, matched, sourced, reviewed and kept current, and how every product draws on the same layer.',
            'The part that is hardest to copy is the connected layer. Facts link to firms, firms to funds, funds to companies, companies to people and events, across four layers you can walk one at a time. A typical firm reaches about 40 entities within two layers, and about 4,000 within four. Across the whole graph there are more than 530,000 connected entities and more than 930,000 distinct connections. Anyone can draw a screen on top of that. Building what sits underneath takes a year.',
          ],
          pull: 'A screen can be copied. A system is built, one layer at a time.',
        },
        {
          heading: 'Plans meet customers',
          paragraphs: [
            'Here is what the year taught me about plans. A plan is a hypothesis wearing a suit. Ours met customers, and the customers rewrote it. We built Command for fund operations, took it back to the same people, and found the real bottleneck sitting outside the fund: portfolio updates arriving in a dozen shapes and no two alike. That became Ascent. About four weeks before the review, an investor told us to come back when we had 5,000 deal discovery entities. Not 5,000 random records: companies an investor could actually discover. Investors had been asking for a better place to find deals, and that sentence made the ask concrete. So we launched Deal Discovery inside Atlas, and today it holds 7,199 discovery-ready companies, each with a sector, description, country and website on file. What kept our conviction through all of this was simple: the pieces worked. We connected them together and enhanced them, and each one made the others stronger. Every product we have is a conversation we refused to forget.',
          ],
          pull: 'A plan is a hypothesis wearing a suit.',
        },
        {
          heading: 'The products, in plain words',
          paragraphs: [
            'Command is not just a fund CRM. It is built for operations, and it is connected to Ascent, so the work that used to land on the operations or admin team arrives already organised. Ascent is not an ordinary data room either. It is one of its kind: a startup\'s story, kept ready, an application you can carry with you and use for anything, for anyone. Orbit is the one people question most, because there were players already. We built it because incubation centres across India are building the next successful companies, and they deserve the same connected layer behind them. Observatory, which sits inside Atlas, is where the data speaks in full sentences: research reports written from the same connected system. Our three-volume series starts with India\'s AIF universe, which found 2,036 registered funds, commitments 3.9 times their 2021 level, and 82 percent of managers running a single fund. Volume 2 covers the ecosystem builders and Volume 3, due in December, follows capital across the start-up chain. Alongside it we keep writing entity reports on builders, capital managers and capital providers, each figure traced back to its source.',
          ],
        },
        {
          heading: 'Not everything survived the trip',
          paragraphs: [
            'Not everything survived the trip. AnnoNest was real work, and we paused it. Other things appeared where we were not looking: Samaroh was born in the margins of Orbit and Command events. Incubation centres run events all the time, and a column in a sheet was never going to be enough. So the side-quest became a product, and two event organisers already run on it. I used to call that wandering. I now think direction is something you find by moving, not something you announce before you leave.',
          ],
          pull: 'Direction is something you find by moving.',
        },
        {
          heading: 'From building to selling',
          paragraphs: [
            'If this letter has talked mostly about building, that is because Year One was a building year. It is not where the story stops. From now until the end of 2027, the work is growth and customer conversations. We know who we are building for, and we have a plan to reach them properly.',
            'It has already started. Orbit and Ascent are in the hands of pilot customers today, more than 50 users between them: incubation centres on Orbit, founders and the funds that back them on Ascent. They are teaching us faster than any plan could. Next in line are Atlas and Command. Atlas, because the data is ready to be sold and investors are already asking for Deal Discovery. Command, because fund operations teams feel the problem every week.',
            'We are not betting on one door. We are using all of them: our network, strategic partnerships, the events we run and attend, direct outbound, and social media, where we show our working in public. Each channel does a different job. The network opens the first conversation, partners bring trust we could not buy, events turn handshakes into pilots, outbound finds the people who did not know to look for us, and social media keeps the whole thing visible.',
            'So the second year has a different shape. Less of the quiet work nobody sees, more of the conversations that decide what we build next. We will write down how that went, the failures included, in the Year Two review.',
          ],
          pull: 'Year One we built the system. Year Two we put it in front of customers.',
          inset: {
            title: 'Where the customer conversations are today',
            items: [
              { name: 'Orbit', note: 'Pilot customers using it today: incubation centres in India' },
              { name: 'Ascent', note: 'Pilot customers using it today: founders and the funds that collect their updates' },
              { name: 'Atlas', note: 'Next: the data is ready to be sold, Deal Discovery already has investor pull' },
              { name: 'Command', note: 'Next: fund operations, portfolio management and LP reporting' },
            ],
            foot: '50+ users across the pilots, as of 2 December 2026.',
          },
        },
        {
          heading: 'What never stopped',
          paragraphs: [
            'What never stopped was the building. Underneath every screen is a layer nobody applauds, and a team of interns, fellows and colleagues learned to hold the standard of showing our working. People ask whether changing direction this often is a weakness. I think it is the opposite of drifting. Focus belongs to the problem, not to the product. The product is only our best answer so far. The problem has not moved: private market information is scattered, uneven and expensive to trust. We simply kept getting closer to it, and getting closer meant being wrong in useful ways, quickly.',
            'So this is the first page of a record we will keep every December, with the same sections each year, the failures included. Put the pages side by side in five years and you will see exactly what we became. Year One was the foundation. We poured it fast, we poured parts of it crooked, and we are still pouring. The best part is that the work is nowhere near done.',
          ],
          pull: 'Focus belongs to the problem, not to the product.',
        },
      ],
      signature: 'Ankit Kumar Suman, Founder, LabelNest',
    },
    quotes: [{ text: 'The interface can be replicated. The system cannot.', by: 'Ankit Kumar Suman, Founder' },
      { text: 'Build intelligent systems that solve real problems, make data more reliable, and create meaningful impact.', by: 'Suhas Bhat, AI/ML Engineer-I' },
      { text: 'Still learning, still growing, and grateful for all the opportunities and people who made this journey worthwhile.', by: 'Srishti, Analyst, People and Culture' },
      { text: 'Learning, adapting, making it happen.', by: 'Shubham, Analyst' },
      { text: "You don't always have to know the way. Sometimes you just need to take the first step and trust yourself to figure it out.", by: 'Sumedha, Analyst, Startup Ops' },
      { text: 'Growth begins when we stop holding ourselves back, step out of our comfort zones, and become willing to take on what once felt impossible.', by: 'Suganya Gautam, Analyst, Ecosystem Relations' },
      { text: 'What you do when no one is watching determines how much you do when everyone is watching.', by: 'The line Ankit Kumar Suman, Founder, follows', credit: 'Words by Harsha Bhogle', top: true },
    ],
    journey: [
      { name: 'NestHR', kind: 'built', note: 'Built for ourselves after third-party HR tools fell short' },
      { name: 'Exchange', kind: 'pivot', note: 'The first big idea. Early, and met the buyer-and-seller problem' },
      { name: 'Atlas', kind: 'live', note: 'The system behind the data. Went public in November 2026' },
      { name: 'Command', kind: 'live', note: 'Built for fund operations' },
      { name: 'Ascent', kind: 'pivot', note: 'Born from what Command exposed' },
      { name: 'Orbit', kind: 'live', note: 'For the incubation centres building the next companies' },
      { name: 'Samaroh', kind: 'experiment', note: 'Event technology, found by noticing a hard workflow' },
      { name: 'AnnoNest', kind: 'paused', note: 'Annotation infrastructure. Paused, kept in the record' },
    ],
    charts: {
      entities: [
        { label: 'People', value: 165164 },
        { label: 'Investment funds', value: 164044 },
        { label: 'Events', value: 103935 },
        { label: 'Capital seekers', value: 91981 },
        { label: 'Capital managers', value: 37251 },
        { label: 'Capital providers', value: 14709 },
      ],
      layers: [
        { label: 'Layer 1: direct', reach: 1 },
        { label: 'Within 2 layers', reach: 40 },
        { label: 'Within 3 layers', reach: 185 },
        { label: 'Within 4 layers', reach: 4007 },
      ],
      layersNote: 'A typical entity (median) in the relationship graph, counting everything reachable up to that layer. The whole graph holds more than 530,000 connected entities and more than 930,000 distinct connections.',
      sources: [
        { label: 'SEC filings (IAPD and EDGAR)', share: 52 },
        { label: 'Regulators such as SEBI, company websites, news and other primary documents', share: 48 },
      ],
    },
    metrics: {
      funds: { value: '164,044', note: 'Funds shown on Atlas' },
      managers: { value: '37,251', note: 'Plus 10,620 RIAs and 10,248 mutual-fund houses, counted separately' },
      providers: { value: '14,709' },
      companies: { value: '91,981' },
      people: { value: '165,164' },
      events: { value: '103,935' },
      facts: { value: '7.4 million+', note: 'Each with its source recorded' },
      sources: { value: '650,000+' },
      relationships: { value: '1.1 million+' },
    },
    behind: [
      { value: '8.5M+', label: 'Field reviews logged in DataNest', note: 'Every reviewed value records who or what checked it, and when' },
      { value: '7.4M+', label: 'Edits kept with their old value', note: 'DataNest keeps the audit trail so any change can be traced and reverted' },
      { value: '1.0M+', label: 'Lines of code, live products', note: 'Approximate, across eleven codebases: DataNest, NestLens, NestIntel, NestResolve, NestHR and more' },
      { value: '120K', label: 'Lines in AnnoNest, then paused', note: 'Real work, kept in the record on purpose' },
      { value: '40+', label: 'Interns and fellows', note: 'Across intern batches and two fellowship batches, working on real data and product problems' },
      { value: '2', label: 'Fellowship batches', note: 'Cohorts that worked on real data and product problems' },
    ],
    products: [
      { name: 'NestHR', href: '/nesthr', status: 'Live', text: 'The first thing we built. We tried third-party HR systems, were not satisfied, and made our own. The first iteration was built by Snehal and the intern batch, with Sumedha guiding what HR needs.', icp: 'HR teams and people leads (first built for our own team)' },
      { name: 'NestLens Atlas', href: '/announcements/atlas-what-you-can-do', status: 'Live', text: 'Private market intelligence: capital providers, capital managers, companies, funds, events and the relationships between them, with the source of every fact recorded.', icp: 'Investors, researchers, analysts and capital teams who need sourced private market intelligence' },
      { name: 'NestLens Command', href: '/nestlens/command', status: 'Live', text: 'Not just a fund CRM. Built for operations: fund operations, portfolio management and LP reporting, and connected to Ascent so the work that used to fall on the operations or admin team arrives already organised.', icp: 'Fund managers, and their operations and admin teams' },
      { name: 'NestLens Ascent', href: '/nestlens/capital', status: 'Live', text: 'Not an ordinary data room. A startup\'s story kept ready, an application you carry with you and use for anything, for anyone. It began as the answer to a problem Command exposed: portfolio updates arriving separately, in different formats.', icp: 'Startup founders raising capital, and the funds that collect their updates' },
      { name: 'NestLens Orbit', href: '/nestlens/orbit', status: 'Live', text: 'There were players already. We built it because incubation centres in India are building the next successful companies, and they deserve a connected layer behind that work.', icp: 'Incubation centres and accelerators across India' },
      { name: 'NestLens Connect', href: '/nestlens/connect', status: 'Live', text: 'The place where the ecosystem meets: partners, mentors, funds and startups find each other, apply, get matched and work together. A listing is consent, deal flow is vetted, and every conversation starts from structured information instead of a cold introduction.', icp: 'Incubators, accelerators, mentors, funds and startups that want to connect through one trusted layer' },
      { name: 'Sentinel', href: 'https://sentinel.labelnest.in', status: 'Live', text: 'The product that completes the private market ecosystem. Atlas shows what is happening, Command runs the fund, Ascent readies the startup, and Sentinel scores the risk across all of it: a clear number out of 100 for each fund or company, with the reasons beside it. It learns from Atlas benchmarks and, for funds that opt in, their own Command data, and it never hands raw Atlas rows to anyone.', icp: 'Investors and fund teams who need a plain, explained view of portfolio risk' },
      { name: 'Deal Discovery', href: 'https://atlas.labelnest.in/intelligence/discovery', status: 'Live', text: 'Part of Atlas. Helps investors find companies before the round, not after it. 7,199 discovery-ready companies, each with sector, description, country and website on file.', parent: 'NestLens Atlas', icp: 'Investors looking for companies before the round' },
      { name: 'Observatory', href: 'https://atlas.labelnest.in/observatory/india-aif-universe-vol-1', status: 'Live', parent: 'NestLens Atlas', text: 'Part of Atlas. Research from the same connected system: Volume 1 maps India\'s AIF universe: 2,036 registered funds, commitments 3.9 times their 2021 level, 82 percent of managers running a single fund. Volume 2 covers ecosystem builders, Volume 3 follows capital across the start-up chain, and entity reports go deeper on builders, capital managers and capital providers. Every figure traces to its source.', icp: 'Investors, policy teams, ecosystem builders and analysts who read research' },
      { name: 'NestLens Exchange', href: '/nestlens/exchange', status: 'Live', text: 'The original idea: a Datarade-style marketplace where anyone can buy or sell data, from private market intelligence to AI training data. Live today. We were early and met the buyer-and-seller chicken-and-egg problem; our effort on it has reduced.', icp: 'Data buyers and sellers: companies, AI teams and data owners' },
      { name: 'Intelligent Studios', href: '/announcements/atlas-what-you-can-do', status: 'Live', text: 'Part of Atlas. Research and report creation from plain-English instructions, with every figure showing its source.', parent: 'NestLens Atlas', icp: 'Analysts and associates who write research reports' },
      { name: 'Samaroh', href: 'https://samaroh.labelnest.in', status: 'Experimental', text: 'Born from Orbit and Command events. Incubation centres needed more than a column in a sheet to run theirs, so we built registration, organisation and management in one place. Two event organisers already run on it.', icp: 'Event organisers, starting with incubation centres' },
      { name: 'AnnoNest', status: 'Paused', text: 'Annotation infrastructure. Explored and developed, then paused. Kept in the record on purpose.' },
    ],
    engines: [
      {
        name: 'NestIntel',
        line: 'The engine that reads the world, so nobody has to type it in.',
        intro: 'NestIntel is our AI engine for finding, reading and understanding the information private markets run on. It discovers the right websites and pages, pulls out what matters, and turns messy text into clean records ready for DataNest, using as little agent time and cost as it can.',
        goals: [
          { title: 'Extraction that finds its own way', text: 'It discovers relevant websites and URLs by itself, extracts the useful parts and turns unstructured pages into structured records.' },
          { title: 'Mapping that gets the entity right', text: 'Each fact is matched to the right company, fund, manager, investor, service provider or person, without creating duplicates or wrong links.' },
          { title: 'Agents used wisely', text: 'Tasks go to the right agent, unnecessary model and API calls are cut, and the cost of every run keeps falling.' },
          { title: 'Quality before it lands', text: 'Values are checked for accuracy, consistency and format before they are allowed into DataNest.' },
          { title: 'One connected pipeline', text: 'Discovery, URL classification, extraction, mapping, validation and enrichment run as a single automated flow rather than separate chores.' },
          { title: 'Built to scale', text: 'An architecture meant to work through very large volumes of websites and entities without adding people.' },
        ],
        today: ['News is live: each article is read once, matched to the right entities, and written through one gateway.', 'Every step of an item is logged under one trace id, so any value can be followed back to the article and the agent that wrote it.', 'Articles about the same event are grouped, so one event is recorded once with several sources.', 'Web URL, filings and association readers are being built on the same flow.'],
        vision: 'The long-term goal is our own language model, a small one trained on business intelligence and the shape of our own data: our entities, relationships and workflows. It would cut dependence on outside models and APIs, sharpen extraction, classification and mapping, and run faster and cheaper. In one line: a self-sufficient engine that carries the whole data lifecycle from discovery to enrichment.',
        href: undefined,
      },
      {
        name: 'DataNest',
        line: 'The system of record, where every fact keeps its receipt.',
        intro: 'DataNest is where everything lands and is kept honest. Every company, fund, manager, capital provider and person lives here once, and every value carries where it came from, when it was last changed, when it was last reviewed, and who or what did each.',
        goals: [
          { title: 'One record per entity', text: 'Duplicates are merged, never deleted, and everything a duplicate knew is carried over before it is retired.' },
          { title: 'Provenance on every field', text: 'Source, updated date, reviewed date and the name behind them are stored for each value, so a number can always be traced and an edit reverted.' },
          { title: 'The writer never marks its own work reviewed', text: 'A separate review step, by a person or by NestAgent, decides whether a value is checked. Until then it is plainly unreviewed.' },
          { title: 'A task inbox for the human parts', text: 'Anything a person must decide becomes one clear task that says what, why, and what each action will do.' },
          { title: 'Feeds everything we sell', text: 'NestLens, Atlas, the reports and the scoring behind Sentinel all read from this single source.' },
        ],
        today: ['More than 8.5 million field reviews logged, each saying who or what checked the value and when.', 'More than 7.4 million edits kept with their old value, so any change can be reverted.', 'Duplicate records are merged with their data and links carried across, then retired, never deleted.', 'People-decisions arrive as tasks in one inbox, each saying what the item is and what every action will write.'],
        vision: 'To be the one place where private market truth is stored, reviewed and explained, so that every product on top can say not just what is known but how we know it.',
      },
      {
        name: 'GrowthOS',
        line: 'The engine that carries our voice out, and brings the answers back.',
        intro: 'GrowthOS is our internal growth system. It runs outbound outreach to the people in our data, tracks replies, bounces and suppressions so nobody is contacted twice or against their wishes, and keeps the internal numbers on how large and how complete our data has become.',
        goals: [
          { title: 'Outreach with manners', text: 'Campaigns, bounces and opt-outs live in one place, so the list stays clean and respectful.' },
          { title: 'Grounded in the data', text: 'Contacts come from DataNest records that already carry a source, instead of lists pasted from elsewhere.' },
          { title: 'A mirror for the company', text: 'Entity counts and a registry of every table across our products give the team one honest view of what we hold.' },
        ],
        today: ['Outbound campaigns, replies, bounces and suppressions tracked in one place.', 'Internal analytics on entity counts across the products.', 'Outreach lists drawn from DataNest records that already carry a source.'],
        vision: 'To let a small team reach the right people at the right time, and let what we learn from every reply make the data better.',
      },
    ],
    data: [
      { title: 'Sourced, not just collected', figure: '7.4M+', figureLabel: 'sourced facts', text: 'More than 7.4 million facts carry their source, drawn from over 650,000 distinct pages. The largest share comes from regulator filings (SEC IAPD and EDGAR, SEBI), then news and company websites.' },
      { title: 'Relationships, not lists', figure: '1.1M+', figureLabel: 'relationships mapped', text: 'More than 1.1 million relationships connect funds, managers, capital providers, companies and people, so a question can follow the links instead of the tabs.' },
      { title: 'Grants and commitments', figure: '2.7M', figureLabel: 'grant lines', text: '2.7 million grant lines from US foundation filings, 33,927 capital-provider commitments to funds, and 55,016 portfolio investment-history rows.' },
      { title: 'Agents that read, decide and write', text: 'Extraction now only reads. Every step after reading is agent work: decide who a fact is about, check that the record exists, name the field, and write the value with its source and the quote it came from. Each step is logged under one trace, and anything a person must decide becomes a task.' },
      { title: 'NestAgent family: where the agents are headed', figure: '2', figureLabel: 'agents live today', text: 'The News agent and the Filings agent write to the data today, each with the source and the quote behind every value. The Web, Association and Deep-expand agents are running in plan mode, proposing what they would write before they are allowed to. The direction: one agent per source, all sharing the same four steps, the same trace and the same review rule, until each reader is live.' },
      { title: 'News: live', text: 'Articles from news sources are read once, matched to the right entities and written through one gateway. Several articles about the same event are grouped so one event is not recorded four times.' },
      { title: 'Web URLs, filings and associations: the same flow', text: 'Company websites, regulator filings and association member lists follow the same four steps as news, one source at a time, so each reader is built once instead of copied.' },
      { title: 'Extraction, simplified', text: 'One reader per source, one entry check and one write gateway, with the older paths replaced first and then removed, each removal on its own.' },
      { title: 'An audit trail', figure: '7.4M', figureLabel: 'recorded field changes', text: '7.4 million recorded field changes, each keeping the old value, so any edit can be traced and reverted.' },
    ],
    people: [
      { title: 'Teams across four functions', text: 'Data, technology, operations and people each became a working team with its own routine, instead of one founder doing everything.' },
      { title: 'Interns and fellows on real work', text: 'We brought in interns and fellows and gave them real product and data problems: research, entity matching, quality checks and coverage tracking. There were learning curves on both sides, and that was the point.' },
      { title: 'Quality checks as a habit', text: 'Workflows for collection, standardisation, verification and review were written down and repeated until they stopped depending on one person.' },
      { title: 'A rule for the whole company', text: 'Every researched fact is stored with its source, and the person or process that wrote it is never the one that reviews it.' },
    ],
    team: [
      { name: 'Suhas Bhat', role: 'AI/ML Engineer-I', text: 'This year gave me real-world AI and data engineering problems, complex systems to understand and meaningful projects to contribute to. It sharpened my technical skills, taught me to think more critically and made me more confident in owning my work. I am proudest of the automated workflows I helped build and improve for website URL discovery, data extraction, classification and mapping, because they showed me how AI can raise data quality and cut manual effort. The lesson: writing code is only one part of solving a problem. Understanding the architecture, finding the root cause and testing assumptions matter just as much, and a reliable solution beats a quick fix. Next year I would love to see LabelNest become a more intelligent, dependable and highly automated platform, with AI agents handling complex workflows with minimal manual intervention.' },
      { name: 'Srishti', role: 'Analyst, People and Culture', text: 'This has been a year of new beginnings. Joining LabelNest opened a new opportunity for me, and I have learned, explored and grown along the way, through challenges and some memorable moments. One of the things I am proudest of is working with and onboarding the students from TAPMI: it let me build relationships with a college, represent LabelNest and grow more confident in taking on responsibility. I have learned that I still have a lot to learn and that not everything goes right the first time. It is fine not to know everything, as long as I keep learning. Next year I hope we grow with more clients, investors and partnerships, and reach new milestones together as a team.' },
      { name: 'Shubham', role: 'Analyst', text: 'This year was a roller coaster of challenges, learning and new experiences. I worked across project management, marketing, content creation and go-to-market strategy, areas I had never touched before, and it pushed me well out of my comfort zone. I tried different approaches, often took the harder route and picked up tips and tricks to keep pace. I want LabelNest to become a stronger, more scalable brand with smarter solutions and a bigger presence in the market.' },
      { name: 'Sumedha', role: 'Analyst, Startup Ops', text: 'This year was full of new experiences. I never imagined stepping out of my domain into something completely different, but with the support and guidance at LabelNest the move felt natural, as if I was always meant to be part of this journey. I am proud of taking on responsibilities beyond my expertise, from HR processes to understanding products to contributing content and visuals, and of being able to handle today what once felt new. I learned that I do not need to be perfect or know everything from the start, and that learning from where you fall short helps more than trying to be flawless. I hope every LabelNest product creates real impact and recognition in its own area, and that we keep growing together as a team.' },
      { name: 'Suganya Gautam', role: 'Analyst, Ecosystem Relations', text: 'This year I took on new challenges and greater responsibility, built meaningful relationships and contributed to new initiatives. I am proudest of how far I have stepped out of my comfort zone: with Ankit’s guidance I have grown more confident starting conversations, building relationships, exploring partnerships and owning my work at NestLens. I am genuinely happy helping build the ecosystem and connecting with investors, mentors and partners. I learned that I sometimes held myself back by overthinking and doubting myself, and that not everything has to be perfect before taking the first step. Next year I would love to see LabelNest become a more connected ecosystem, where all its products and business units work together for startups, investors, mentors and partners, and turn more of the opportunities we are exploring today into real outcomes.' },
    ],
    lessons: [
      { title: 'The product you imagine first is not always the one to build', text: 'We started with assumptions, spoke to customers, built something, took it back to the same people, and sometimes they showed us a different problem. We changed direction, built new things, paused others and kept refining.' },
      { title: 'One solution uncovered the next problem', text: 'Command organised fund operations, but the information still arrived from outside, separately and in different formats. The same problem existed on both sides of the table: funds struggled to collect structured information and founders struggled to maintain it. That is how Ascent began.' },
      { title: 'A directory is not intelligence', text: 'A list of names tells you who exists. Intelligence helps you understand what is happening between them: who invested, who invests together, who is new. More records make a headline; completeness, accuracy and freshness make a dataset useful.' },
      { title: 'We asked the wrong question first', text: 'We began by asking fund teams which software they used. The better question was which part of their work they would happily never do again.' },
      { title: 'Some ideas were paused', text: 'AnnoNest (annotation infrastructure) was explored and developed, then paused. Not everything became a finished product, and every experiment taught us something about building, prioritising and understanding customers.' },
      { title: 'Counts are not quality', text: 'Large numbers were the easy part. Showing the source of each fact, and being careful about the word "verified", took far longer and mattered more.' },
    ],
    highlights: [
      { title: 'Selected for the Sarvam AI startup programme', text: 'LabelNest was selected for the Sarvam AI startup programme, with INR 150K in Sarvam credits.' },
      { title: 'Part of the Razorpay Rize community', text: 'LabelNest is part of Razorpay Rize, one of the largest startup communities in India, run by Razorpay.' },
      { title: 'Atlas launched', text: 'NestLens Atlas went public in November 2026 with sourced private market intelligence, a plain-English Studio for reports, and plans for individuals and teams.' },
      { title: 'Three connected products', text: 'Command for fund operations, Ascent for startup fundraising readiness and Atlas for private market intelligence, joined by one idea: private market information should be structured, accessible and useful.' },
      { title: 'A data layer with receipts', text: 'Millions of facts, relationships and grants, each traceable to a source, and an audit trail of every change.' },
      { title: 'Beyond the original market', text: 'Samaroh took the same instinct for structuring information into event technology, an industry we had not planned to enter.' },
    ],
    next: [
      { title: 'Take it to market', text: 'The Growth Year: customers, adoption, partnerships and expansion. The foundation exists; the work now is getting it into the hands of the people who need it.' },
      { title: 'Discoverable companies', text: 'Help emerging Indian startups build structured data rooms so investors can explore relevant companies without waiting for an introduction.' },
      { title: 'Deeper trust', text: 'Move from automated review towards a visible share of facts reviewed by people, and publish that share.' },
      { title: 'Keep the record', text: 'Publish the Growth Year review next December, with the same sections, the failures included.' },
    ],
    definitions: [
      'Counts are what Atlas shows, frozen on the date above. They are not live and will not change after publication.',
      'Capital managers, mutual-fund houses and registered investment advisers are counted separately.',
      'Reviews by NestAgent are automated; they are not described here as human verification.',
    ],
  },
]

export function getReview(slug: string): AnnualReview | undefined {
  return ANNUAL_REVIEWS.find((r) => r.slug === slug)
}

// Production hides drafts; Vercel previews and local dev show them for review.
export function isVisible(r: AnnualReview): boolean {
  if (r.state !== 'draft') return true
  return process.env.VERCEL_ENV !== 'production'
}

export function visibleReviews(): AnnualReview[] {
  return ANNUAL_REVIEWS.filter(isVisible).sort((a, b) => a.slug.localeCompare(b.slug, undefined, { numeric: true }))
}

export function publicReviews(): AnnualReview[] {
  return ANNUAL_REVIEWS.filter((r) => r.state !== 'draft')
}
