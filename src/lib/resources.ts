// Free templates and audience hubs on labelnest.in. Templates are structure only (columns and criteria): no figures, no legal or scheme advice.
// Product sentences are the founder-approved definitions (15 Dec 2026): keep them word for word.

export const ORBIT_URL = 'https://orbit.labelnest.in'
export const AVLOKAN_URL = 'https://avlokan.labelnest.in'
export const SAMAROH_URL = 'https://samaroh.labelnest.in'
export const RESOURCES_CHECKED = '2026-12-15'

export const orbitHref = (campaign: string): string => `${ORBIT_URL}/?utm_source=labelnest&utm_medium=web&utm_campaign=${encodeURIComponent(campaign)}`

export interface Resource {
  slug: string; title: string; description: string; h1: string; lead: string; file: string; fileLabel: string
  columns: string[]; steps: string[]; faqs: [string, string][]; related: string[]; orbitCampaign: string
}

export const RESOURCES: Resource[] = [
  {
    slug: 'mentor-session-log-template',
    title: 'Mentor Session Log Template for Incubators',
    description: 'Track mentor hours, sessions and outcomes for every startup with a free log built for incubator programmes.',
    h1: 'Mentor session log template for incubators',
    lead: 'This mentor session log template records every mentor hour in an incubator programme: which mentor met which startup, for how long, on what topic, with what outcome and what happens next.',
    file: '/resources/mentor-session-log-template.csv', fileLabel: 'Download the mentor session log (CSV, opens in Excel and Google Sheets)',
    columns: ['Date', 'Mentor', 'Startup', 'Hours', 'Topic', 'Outcome', 'Next step', 'Next session date'],
    steps: ['Add one row after every session, on the day it happens.', 'Keep Topic to a few words and write Outcome as what changed for the startup.', 'Total the Hours column by mentor and by startup at the end of each month for your programme report.', 'Review Next step before the next session so no follow-up is lost.'],
    faqs: [
      ['What should a mentor session log record?', 'The date, the mentor, the startup, the hours, the topic, the outcome and the next step. These seven fields are enough to report mentor hours per startup and per mentor.'],
      ['Can I use this log for a programme report?', 'Yes. Total the Hours column by startup and by mentor, and use the Outcome and Next step columns to describe what the mentoring changed.'],
      ['Is the template free?', 'Yes. Download it, change the columns to suit your programme and keep it.'],
    ],
    related: ['incubator-cohort-tracking-sheet', 'incubator-application-evaluation-rubric'], orbitCampaign: 'mentor-session-log-template',
  },
  {
    slug: 'incubator-cohort-tracking-sheet',
    title: 'Incubator Cohort Tracking Sheet for India',
    description: 'Track every startup in your cohort: stage, milestones, mentors, funding and exits. A free sheet for Indian programme reporting.',
    h1: 'Incubator cohort tracking sheet for India',
    lead: 'This incubator cohort tracking sheet keeps one row per startup in a cohort: stage at entry and now, milestones, mentors, funding and grants received, jobs created and exit or follow-on status, so programme reporting starts from one place.',
    file: '/resources/incubator-cohort-tracking-sheet.csv', fileLabel: 'Download the cohort tracking sheet (CSV, opens in Excel and Google Sheets)',
    columns: ['Startup', 'Cohort', 'City', 'Sector', 'Stage at entry', 'Stage now', 'Milestones reached', 'Mentors assigned', 'Funding raised (INR)', 'Grants received (INR)', 'Jobs created', 'Status', 'Exit or follow-on note', 'Last updated'],
    steps: ['Add each startup when it joins the cohort, with its stage at entry.', 'Update Stage now, Milestones reached and Last updated at each review.', 'Record funding and grants in rupees as they are confirmed, not as they are expected.', 'Filter by Status to produce graduated, exited and dropped lists for your report.'],
    faqs: [
      ['What should an incubator track for each startup?', 'Stage at entry and now, milestones reached, mentors assigned, funding and grants received, jobs created and status. These are the fields most programme reports ask for.'],
      ['How often should the sheet be updated?', 'At every cohort review, and whenever funding or a grant is confirmed. The Last updated column shows which rows are stale.'],
      ['Does this sheet follow a government reporting format?', 'No. It is a general tracking sheet. Check the format required by any scheme or grant you report to and add its columns.'],
    ],
    related: ['mentor-session-log-template', 'incubator-application-evaluation-rubric'], orbitCampaign: 'incubator-cohort-tracking-sheet',
  },
  {
    slug: 'incubator-application-evaluation-rubric',
    title: 'Incubator Application Evaluation Rubric',
    description: 'A weighted scoring rubric and selection sheet for incubator applications. Free to download and edit.',
    h1: 'Incubator application evaluation rubric',
    lead: 'This incubator application evaluation rubric scores each applicant against seven weighted criteria, from team and traction to fit with the programme, and totals the result so reviewers compare applications the same way.',
    file: '/resources/incubator-application-evaluation-rubric.csv', fileLabel: 'Download the evaluation rubric (CSV, opens in Excel and Google Sheets)',
    columns: ['Criterion', 'What the reviewer looks for', 'Weight (%)', 'Score (1 to 5)', 'Weighted score', 'Reviewer note'],
    steps: ['Set the weights to suit your programme. The sheet starts with weights that add up to 100.', 'Have each reviewer score every applicant from 1 to 5 on each criterion and add a note.', 'The weighted score column totals automatically; compare totals across reviewers.', 'Decide the selection threshold before reviewing, not after.'],
    faqs: [
      ['How do you evaluate incubator applications?', 'Score every applicant against the same weighted criteria, such as team, problem, traction, market and fit with the programme, then compare totals across reviewers.'],
      ['Are the weights fixed?', 'No. The starting weights are a default for you to edit. Change them to match what your programme values and keep the total at 100.'],
      ['Can I collect the applications with a form?', 'Yes. Orbit handles application intake, screening and evaluation rounds for programmes.'],
    ],
    related: ['mentor-session-log-template', 'incubator-cohort-tracking-sheet'], orbitCampaign: 'incubator-application-evaluation-rubric',
  },
]
export const resourceBySlug = (slug: string): Resource | undefined => RESOURCES.find(r => r.slug === slug)

export interface HubLink { label: string; href: string; note: string; external?: boolean }
export interface Hub { slug: string; title: string; description: string; h1: string; lead: string; groups: { heading: string; links: HubLink[] }[] }

const P = {
  nestlens: 'The LabelNest platform for private markets: data on LPs, GPs, funds and companies, a data marketplace, deal sourcing, fund management software, startup data rooms and programme tools, in one place.',
  atlas: 'Private markets data and deal sourcing: reviewed profiles of LPs, GPs, funds, companies and people, with a source and date on every field.',
  exchange: 'A marketplace to buy and sell datasets, research reports, alternative data and AI training data, with verified sellers and escrowed payment.',
  command: 'A fund management workspace.',
  ascent: 'An extended version of data room with a readiness score, email-gated and watermarked sharing, pitch deck analyzer and builder, and deal flow.',
  orbit: 'Software for incubators and accelerators to run programmes.',
  connect: 'Apply to open fund theses, connect with mentors and legal partners.',
  avlokan: 'A searchable directory of funders, grants and competitions.',
  sentinel: 'Risk monitoring for portfolio investments and AI.',
  nesthr: 'HR and campus placement software.',
  samaroh: 'Event management software.',
}
export const PRODUCT_SENTENCE = P

export const HUBS: Hub[] = [
  {
    slug: 'founders', title: 'LabelNest for Founders: Tools, Grants, Investors', description: 'Free founder tools, grants, funders and a data room, in one place for Indian startups raising capital.',
    h1: 'LabelNest for founders',
    lead: 'Everything LabelNest offers a founder raising capital in India: free tools to score your readiness and deck, a directory of grants and funders, and a data room investors can open.',
    groups: [
      { heading: 'Start here', links: [
        { label: 'Who we serve: founders', href: '/who-we-serve/founder', note: 'How LabelNest works for a startup, from first check to investor data room.' },
        { label: 'Ascent', href: '/nestlens/capital', note: P.ascent },
      ] },
      { heading: 'Free tools', links: [
        { label: 'Investor readiness score', href: 'https://ascent.labelnest.in/tools/investor-readiness-score?utm_source=labelnest&utm_medium=web&utm_campaign=hub-founders', note: 'Check your investor readiness score.', external: true },
        { label: 'Pitch deck analyzer', href: 'https://ascent.labelnest.in/tools/pitch-deck-analyzer?utm_source=labelnest&utm_medium=web&utm_campaign=hub-founders', note: 'Run your deck through the analyzer before it reaches an investor.', external: true },
        { label: 'Founder market fit', href: 'https://ascent.labelnest.in/tools/founder-market-fit?utm_source=labelnest&utm_medium=web&utm_campaign=hub-founders', note: 'Test your founder market fit.', external: true },
        { label: 'Product market fit', href: 'https://ascent.labelnest.in/tools/product-market-fit?utm_source=labelnest&utm_medium=web&utm_campaign=hub-founders', note: 'Test your product market fit.', external: true },
      ] },
      { heading: 'Find funding', links: [
        { label: 'Avlokan', href: `${AVLOKAN_URL}/?ref=labelnest-hub-founders`, note: P.avlokan, external: true },
        { label: 'Startup grants in India', href: `${AVLOKAN_URL}/guides/startup-grants-in-india`, note: 'Grants listed in the Avlokan directory, with a page for each.', external: true },
        { label: 'Equity-free grants for startups', href: `${AVLOKAN_URL}/guides/equity-free-grants-for-startups`, note: 'Grants that take no equity: cash, cloud credits or services.', external: true },
        { label: 'Prompt playbooks', href: '/briefings/playbooks', note: 'Ready-made prompts for finding seed funds, angels and open grants.' },
      ] },
      { heading: 'Meet people', links: [
        { label: 'Connect', href: '/nestlens/connect', note: P.connect },
        { label: 'Samaroh', href: '/samaroh', note: P.samaroh },
      ] },
    ],
  },
  {
    slug: 'incubators-and-ecosystem-builders', title: 'LabelNest for Incubators and Ecosystem Builders', description: 'Run programmes in Orbit, use free templates, and connect cohorts to mentors, grants and investors.',
    h1: 'LabelNest for incubators and ecosystem builders',
    lead: 'Everything LabelNest offers an incubator, accelerator or ecosystem builder: software to run a programme, free templates for mentoring, tracking and selection, and links to grants, mentors and events.',
    groups: [
      { heading: 'Start here', links: [
        { label: 'Who we serve: incubators and accelerators', href: '/who-we-serve/incubator', note: 'How Orbit and Ascent work together for a programme.' },
        { label: 'Orbit', href: '/nestlens/orbit', note: P.orbit },
        { label: 'Ascent', href: '/nestlens/capital', note: P.ascent },
      ] },
      { heading: 'Free templates', links: RESOURCES.map(r => ({ label: r.h1.charAt(0).toUpperCase() + r.h1.slice(1), href: `/resources/${r.slug}`, note: r.description })) },
      { heading: 'Connect your cohort', links: [
        { label: 'Connect', href: '/nestlens/connect', note: P.connect },
        { label: 'Avlokan', href: `${AVLOKAN_URL}/?ref=labelnest-hub-incubators`, note: P.avlokan, external: true },
        { label: 'Samaroh', href: '/samaroh', note: P.samaroh },
        { label: 'Orbit on its own site', href: orbitHref('hub-incubators'), note: 'Open Orbit to see the programme workspace.', external: true },
      ] },
    ],
  },
  {
    slug: 'investors-and-fund-managers', title: 'LabelNest for Investors and Fund Managers', description: 'Private markets data, deal sourcing, a fund workspace and portfolio risk monitoring for LPs and GPs.',
    h1: 'LabelNest for investors and fund managers',
    lead: 'Everything LabelNest offers an LP, GP or fund manager: reviewed data on LPs, GPs, funds, companies and people, a workspace to run the fund, and risk monitoring for the portfolio.',
    groups: [
      { heading: 'Start here', links: [
        { label: 'Who we serve: fund managers', href: '/who-we-serve/gp', note: 'How a GP uses LabelNest from sourcing to portfolio.' },
        { label: 'Who we serve: capital providers', href: '/who-we-serve/lp', note: 'How an LP uses LabelNest to research managers and funds.' },
      ] },
      { heading: 'Products', links: [
        { label: 'Atlas', href: '/nestlens/intelligence', note: P.atlas },
        { label: 'Command', href: '/nestlens/command', note: P.command },
        { label: 'Exchange', href: '/nestlens/exchange', note: P.exchange },
        { label: 'Connect', href: '/nestlens/connect', note: P.connect },
        { label: 'Sentinel', href: '/sentinel', note: P.sentinel },
      ] },
      { heading: 'Explore', links: [
        { label: 'NestLens', href: '/nestlens', note: P.nestlens },
        { label: 'Briefings', href: '/briefings', note: 'Research and prompt playbooks built on LabelNest data.' },
      ] },
    ],
  },
  {
    slug: 'companies-and-colleges', title: 'LabelNest for Companies and Colleges', description: 'HR and campus placement software, event management and data services for companies and colleges.',
    h1: 'LabelNest for companies and colleges',
    lead: 'Everything LabelNest offers a company or a college: HR and campus placement software, event management, and expert data services.',
    groups: [
      { heading: 'Products', links: [
        { label: 'NestHR', href: '/nesthr', note: P.nesthr },
        { label: 'Samaroh', href: '/samaroh', note: P.samaroh },
      ] },
      { heading: 'Services', links: [
        { label: 'Data sourcing and annotation services', href: '/services', note: 'Expert human data operations: data sourcing, AI training data annotation, entity enrichment, document extraction and custom workflows.' },
        { label: 'Contact', href: '/contact', note: 'Talk to the LabelNest team.' },
      ] },
    ],
  },
]
export const hubBySlug = (slug: string): Hub | undefined => HUBS.find(h => h.slug === slug)
