// Free templates and audience hubs on labelnest.in. Templates are structure only (columns and criteria): no figures, no legal or scheme advice.
// Product sentences are the founder-approved definitions (15 Dec 2026): keep them word for word.

export const ORBIT_URL = 'https://orbit.labelnest.in'
export const AVLOKAN_URL = 'https://avlokan.labelnest.in'
export const SAMAROH_URL = 'https://samaroh.labelnest.in'
export const RESOURCES_CHECKED = '2026-12-16'

export const orbitHref = (campaign: string): string => `${ORBIT_URL}/?utm_source=labelnest&utm_medium=web&utm_campaign=${encodeURIComponent(campaign)}`

export interface GuideSection { heading: string; paragraphs?: string[]; items?: string[]; ordered?: boolean }
export interface Resource {
  slug: string; title: string; description: string; h1: string; lead: string
  // Templates have a download, columns and steps; guides have sections, sources and a note instead.
  file?: string; fileLabel?: string; columns?: string[]; steps?: string[]
  sections?: GuideSection[]; sources?: { label: string; href: string }[]; note?: string
  faqs: [string, string][]; related: string[]; orbitCampaign: string
}
export const ORBIT_FORM_BUILDER_URL = `${ORBIT_URL}/tools/incubator-application-form-builder?utm_source=labelnest&utm_medium=web&utm_campaign=resources`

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
    related: ['incubator-cohort-tracking-sheet', 'incubator-application-evaluation-rubric', 'incubator-impact-report-template'], orbitCampaign: 'mentor-session-log-template',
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
    related: ['mentor-session-log-template', 'incubator-application-evaluation-rubric', 'incubator-impact-report-template'], orbitCampaign: 'incubator-cohort-tracking-sheet',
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
      ['Can I collect the applications with a form?', 'Yes. Orbit has an incubator application form template with India-ready fields and a matching scoring sheet, and applications arrive in your programme there.'],
    ],
    related: ['mentor-session-log-template', 'incubator-cohort-tracking-sheet'], orbitCampaign: 'incubator-application-evaluation-rubric',
  },
  {
    slug: 'incubator-impact-report-template',
    title: 'Incubator Impact Report Template for India',
    description: 'A free impact report template for incubators: cohort, mentoring, funding, jobs and programme spend, laid out for funders and boards.',
    h1: 'Incubator impact report template',
    lead: 'This incubator impact report template sets out what an incubator tells a funder or board at the end of a period: who the programme served, what support it gave, what changed for the startups, and how the programme money was used, with a place for each number and the evidence behind it.',
    file: '/resources/incubator-impact-report-template.csv', fileLabel: 'Download the impact report template (CSV, opens in Excel and Google Sheets)',
    columns: ['Section', 'Metric', 'What to count', 'Value', 'Period', 'Source or evidence', 'Note'],
    steps: ['Fix the reporting period first, such as a financial year or a cohort, and use it on every row.', 'Fill Value only from records you can show: the cohort tracking sheet, the mentor session log and your bank and grant records.', 'Write where each number came from in Source or evidence, so a funder can ask and you can answer.', 'Count funding and grants only when they are confirmed, not expected.', 'Finish the Story rows last, with each startup\'s consent, and keep them short.'],
    faqs: [
      ['What goes in an incubator impact report?', 'Who the programme served, the support it gave, what the startups achieved, how the programme money was used, and a short account of what worked and what did not. Each number should have a source.'],
      ['Where do the numbers come from?', 'From the records you already keep: the cohort tracking sheet for startups, funding, grants and jobs, the mentor session log for mentor hours, and your accounts for programme spend.'],
      ['Does this follow a scheme or funder format?', 'No. It is a general template. Check the format any scheme or funder asks for and add its fields or rename the columns to match.'],
      ['Can Orbit produce this report from programme data?', 'Orbit keeps the cohort, mentor sessions and milestones in one place, so the figures for this report come from the programme records instead of separate sheets.'],
    ],
    related: ['incubator-cohort-tracking-sheet', 'mentor-session-log-template', 'utilisation-certificate-incubator-grant'], orbitCampaign: 'incubator-impact-report-template',
  },
  {
    slug: 'utilisation-certificate-incubator-grant',
    title: 'Utilisation Certificate for Incubator Grants',
    description: 'Plain-English steps to prepare a utilisation certificate for an incubator grant, with links to official sources.',
    h1: 'Utilisation certificate for an incubator grant',
    lead: 'A utilisation certificate states that a grant was spent on the purpose it was sanctioned for. This guide sets out the steps an incubator usually follows to prepare one, and the records to keep from the first day so the certificate is easy to produce.',
    sections: [
      { heading: 'What a utilisation certificate is', paragraphs: ['Government grants are released with conditions. The utilisation certificate, often called a UC, tells the funder how much of the grant was received, how much was spent and on what, and what balance remains. Funders commonly ask for one with each tranche claim or each year, as the sanction letter sets out.'] },
      { heading: 'Steps to prepare one', ordered: true, items: [
        'Read the sanction letter and the scheme guidelines first. They name the format, the heads of expenditure and the attachments, and formats differ between ministries and schemes.',
        'Keep the grant in its own bank account and record every payment with an invoice or other proof and the approval behind it.',
        'Group the spending under the heads the sanction letter lists, and compare each head with what was approved.',
        'Reconcile the totals with your books and the bank statement, so received, spent and balance agree.',
        "Fill in the funder's own format. Do not rebuild it from another scheme's form.",
        "Get it signed as the funder requires. Ministry instructions for government grants, for example, ask for a chartered accountant to issue the certificate, with the accountant's membership number, and for the organisation's authorised signatory to countersign it. Confirm who signs for your scheme.",
        'Submit it with the attachments the scheme asks for, such as audited accounts or a progress report, and keep a copy with proof of submission.',
      ] },
      { heading: 'Records to keep through the grant period', items: [
        'The sanction letter, the scheme terms and any approved changes',
        'Bank statements for the grant account',
        'Invoices and payment proofs, filed by head of expenditure',
        'Mentor sessions, cohort records and the milestones each startup reached',
        'Programme outputs the funder asked you to report, such as startups supported',
      ] },
      { heading: 'Start managing your centre before you register', paragraphs: ['You do not have to wait for registration or a sanction to work in an organised way. If cohort records, mentor hours, milestones and programme finance live in one workspace from the first day, the evidence a funder asks for is already in one place. Orbit is software for incubators and accelerators to run programmes, and the mentor session log and cohort tracking sheet below give you a starting structure.'] },
    ],
    sources: [
      { label: 'Startup India: Guidelines for the Startup India Seed Fund Scheme (official PDF)', href: 'https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Guidelines%20for%20Startup%20India%20Seed%20Fund%20Scheme.pdf' },
      { label: 'Startup India: Handbook for Incubator Managers (official PDF)', href: 'https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/incubator_page_content/Handbook%20for%20Incubator%20Managers.pdf' },
      { label: 'Example of ministry instructions on utilisation certificates (Ministry of Culture)', href: 'https://www.indiaculture.gov.in/sites/default/files/Schemes/InstructionsonUtilizationCertificatePAGS_23.10.2017.pdf' },
    ],
    note: 'This guide is general information, not legal, tax or accounting advice. We link to the official documents and do not copy their forms. Check your sanction letter, the scheme guidelines and your chartered accountant.',
    faqs: [
      ['What is a utilisation certificate?', 'A statement that a grant was used for the purpose it was sanctioned for, showing the amount received, the amount spent and the balance.'],
      ['Who signs a utilisation certificate for an incubator grant?', "It depends on the scheme. Ministry instructions for government grants ask for a chartered accountant to issue it and the organisation's authorised signatory to countersign. Check your sanction letter."],
      ['Is there one standard format?', 'No. Formats differ between ministries and schemes. Use the one in your sanction letter or scheme guidelines.'],
      ['What should an incubator keep from day one?', 'The sanction letter, grant bank statements, invoices and payment proofs by head of expenditure, and programme records such as mentor sessions, cohort data and milestones.'],
    ],
    related: ['mentor-session-log-template', 'incubator-cohort-tracking-sheet', 'how-to-start-an-incubator-in-india'], orbitCampaign: 'utilisation-certificate-incubator-grant',
  },
  {
    slug: 'how-to-start-an-incubator-in-india',
    title: 'How to Start an Incubator in India',
    description: 'A step-by-step guide to launching an incubator in India: legal structure, funding schemes and a first-year plan.',
    h1: 'How to start an incubator in India',
    lead: 'Starting an incubator in India means choosing a focus, forming a legal entity, finding funding and running a first cohort. This guide takes the steps in order and shows how to run your centre in an organised way before registration is complete.',
    sections: [
      { heading: '1. Decide what the incubator is for', paragraphs: ['Pick a sector or stage, a city and the kind of startup you want to serve. Decide what you will offer: space, mentors, access to funding, access to customers. A narrow focus is easier to staff and easier to explain to funders and founders.'] },
      { heading: '2. Choose a legal structure', paragraphs: ['Incubators in India are usually set up as a society, a trust or a Section 8 company. Which one fits depends on who will fund you and what that funder requires. Startup India lists different entity requirements for different incubator schemes, so read the rules of any scheme you plan to apply to before you register.'] },
      { heading: '3. Look at how it will be funded', paragraphs: ["Funding for incubators can come from government schemes, state startup policies, corporate and CSR partners, and fees or equity from the startups you support. The Startup India Seed Fund Scheme, run by DPIIT, gives grants to eligible incubators under its published guidelines. Check each scheme's own guidelines for eligibility, amounts and conditions."] },
      { heading: '4. Design the programme', items: [
        'Length of a cohort, number of startups and how often you run one',
        'An application form that collects what you need to select well, such as the free Orbit application form template',
        'A selection rubric, such as the incubator application evaluation rubric',
        'A mentor network and a way to log every session',
        'Milestones for each startup and a way to review them with the cohort',
      ] },
      { heading: '5. Plan the first year', ordered: true, items: [
        'Quarter 1: register the entity, open the bank account, write your policies, design the programme and build the application form and mentor network.',
        'Quarter 2: open applications, screen and select the first cohort.',
        'Quarter 3: run the cohort, log mentor hours and track milestones for every startup.',
        'Quarter 4: review results, prepare your first impact report, hold a demo day and plan the second cohort.',
      ] },
      { heading: 'Start managing your centre before you register', paragraphs: ['The application form, the selection rubric, the mentor log and the cohort tracking sheet do not depend on registration, so you can set them up now. Orbit is software for incubators and accelerators to run programmes. Starting there means applicants, mentors and records are already organised when registration and funding arrive.'] },
    ],
    sources: [
      { label: 'Startup India: incubator schemes (official)', href: 'https://www.startupindia.gov.in/content/sih/en/incubator-schemes.html' },
      { label: 'Startup India: Guidelines for the Startup India Seed Fund Scheme (official PDF)', href: 'https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Guidelines%20for%20Startup%20India%20Seed%20Fund%20Scheme.pdf' },
      { label: 'Startup India: Handbook for Incubator Managers (official PDF)', href: 'https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/incubator_page_content/Handbook%20for%20Incubator%20Managers.pdf' },
    ],
    note: 'This guide is general information, not legal or financial advice. Scheme rules change, so confirm eligibility and amounts in the official documents above before you register or apply.',
    faqs: [
      ['What legal structure does an incubator in India need?', 'Incubators are usually set up as a society, a trust or a Section 8 company. The right one depends on your funders, because schemes set their own entity requirements.'],
      ['Do I need to register before I start?', 'You need a legal entity to receive funds or apply to most schemes. You can design the programme, the application form, the rubric and the mentor network before you register.'],
      ['Which schemes fund incubators in India?', "The Startup India Seed Fund Scheme is one, with its own guidelines. States also run startup policies. Check each scheme's official guidelines for eligibility."],
      ['How long should a cohort run?', 'Programmes run from a few months to a year. Choose a length that fits your sector and the stage of the startups you take.'],
    ],
    related: ['incubator-application-evaluation-rubric', 'mentor-session-log-template', 'utilisation-certificate-incubator-grant'], orbitCampaign: 'how-to-start-an-incubator-in-india',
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
  ascent: 'An extended version of data room with a Startup Readiness Level from 0 to 9, a readiness score, email-gated and watermarked sharing, pitch deck analyzer and builder, and deal flow.',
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
        { label: 'Startup readiness level', href: 'https://ascent.labelnest.in/tools/startup-readiness-level?utm_source=labelnest&utm_medium=web&utm_campaign=hub-founders', note: 'Rate your startup from 0 to 9 across six areas.', external: true },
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
      { heading: 'Free templates and guides', links: [{ label: 'Incubator application form builder', href: ORBIT_FORM_BUILDER_URL, note: 'India-ready application form and scoring sheet, built in Orbit.', external: true }, ...RESOURCES.map(r => ({ label: r.h1.charAt(0).toUpperCase() + r.h1.slice(1), href: `/resources/${r.slug}`, note: r.description }))] },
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
