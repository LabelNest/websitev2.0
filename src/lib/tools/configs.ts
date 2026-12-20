import type { AudienceId, ProductId, ToolConfig, ToolFaq } from './types'

const common = (what: string): ToolFaq[] => [
  { q: 'How long does it take?', a: 'About five minutes. Your answers are saved in your browser, so a refresh does not lose them.' },
  { q: 'Do I need to sign up?', a: 'No account is needed. You see your score and band straight away. To open the full report (every area and your three biggest gaps with a fix for each) you give your email, and we send you a copy.' },
  { q: 'Who can see my answers?', a: `Nobody, unless you send your result yourself. If you took ${what} from a group link, the sender sees your scores, never your answers, and your name only if you tick a box.` },
]

export const PRODUCT_NAME: Record<ProductId, string> = { orbit: 'Orbit', command: 'Command', ascent: 'Ascent' }

export const AUDIENCES: Record<AudienceId, { name: string; short: string; line: string; product: ProductId; metaTitle: string; metaDescription: string }> = {
  incubators: { name: 'Incubators and accelerators', short: 'Incubators', line: 'Run the centre from records, not spreadsheets.', product: 'orbit',
    metaTitle: 'Free tools for incubators and accelerators', metaDescription: 'Free five-minute tests for incubators: score your operations, check assessment readiness and see what your spreadsheets cost each year.' },
  funds: { name: 'Funds and fund managers', short: 'Funds', line: 'Be LP-ready every quarter, not after a rebuild.', product: 'command',
    metaTitle: 'Free tools for funds and fund managers', metaDescription: 'Free five-minute tests for funds: score your fund operations and check how reliably your portfolio companies report. No sign-up needed.' },
  'state-bodies': { name: 'State and network bodies', short: 'State & network bodies', line: 'See every centre you run or fund in one picture, then back what works.', product: 'orbit',
    metaTitle: 'Free tools for state and network bodies', metaDescription: 'For state bodies and any public or private group that runs several incubators: send one link to your centres and startups and see the combined picture.' },
  founders: { name: 'Startup founders', short: 'Founders', line: 'Know what investors will ask, before they ask.', product: 'ascent',
    metaTitle: 'Free tools for startup founders', metaDescription: 'Free five-minute tests for founders: see how fundable you are and how ready your reporting is for investors. Free, no sign-up needed.' },
}

export const TOOLS: ToolConfig[] = [
  {
    id: 'incubator-operations-score', audience: 'incubators', title: 'Incubator Operations Score', product: 'orbit',
    hook: 'Could your centre produce a funder report tomorrow without a weekend of spreadsheets?',
    measures: 'How well your centre tracks startups, selects them, supports them with mentors and investor access, tracks milestones, reports outcomes, follows alumni and protects documents, in 25 questions.',
    metaTitle: 'Incubator Operations Score: free 5-minute test', metaDescription: 'Score how your incubator or accelerator runs in 25 questions. Get a band, your three biggest gaps and one fix for each. Free, no sign-up.',
    cta: { primary: 'Start a 7-day Orbit trial', secondary: 'Book a 20-minute walkthrough' },
    ownQuestions: true, assessmentNotice: true,
    bands: [
      { upTo: 18, label: 'Spreadsheet risk', line: 'Your records depend on people and files, not a system. A funder question or a staff exit would hurt.', tone: 'low' },
      { upTo: 37, label: 'Patchy', line: "Parts work, parts live in someone's head. The gaps below are where hours leak.", tone: 'mid' },
      { upTo: 50, label: 'Strong', line: 'Your operations are in good shape. Next: prove outcomes by cohort and compare against peers.', tone: 'high' },
    ],
    areas: [
      { name: 'Startup tracking', why: 'One record per startup, visible to everyone who needs it.',
        fix: 'Startups sit in several sheets and inboxes, so nobody can say who has gone quiet. Keep one record per startup with stage, last update and history across cohorts. Orbit gives every startup that single record.',
        questions: ['Does every startup have one record that your whole team uses?', "Can you see each startup's stage without asking anyone?", "Can you see each startup's last update without asking anyone?", 'Do you know which startups have gone quiet in the last 30 days?', 'Is startup data from past cohorts kept in the same place as current ones?'] },
      { name: 'Intake and selection', why: 'A fair, written way in is the first thing a funder checks.',
        fix: 'If selection criteria and application numbers live in inboxes, you cannot show that intake is fair or how selective you are. Write the criteria down, record every decision and track the applicant mix. Orbit runs applications through one form and keeps every decision on record.',
        questions: ['Are your selection criteria written down, with every application decision recorded?', 'Could you show how many applications you got and how many you accepted last cohort?', 'Could you show the mix of applicants by gender and location, for example women-led, rural and Tier-2/3?'] },
      { name: 'Mentors and investor access', why: 'Mentor time is your biggest hidden cost and your best proof.',
        fix: 'If sessions are not logged, mentor effort cannot be shown to a funder or matched to a need. Log each session with date, startup and outcome, and match on stage and sector. Orbit logs sessions, shows mentor hours per startup and records every investor introduction.',
        questions: ['Are mentor sessions logged with date, startup and outcome?', 'Can you see mentor hours per startup?', 'Are mentors matched on stage, sector and need, not by memory?', 'Do you track which startups were introduced to investors, and what came of it?'] },
      { name: 'Milestones', why: 'Dated milestones turn support into something you can steer.',
        fix: 'Without dated milestones, a slipping startup is noticed too late. Write milestones with dates, alert the owner when one runs late and log each update. Orbit alerts you when a milestone slips.',
        questions: ['Does every startup have written milestones with dates?', 'Does someone get an alert when a milestone runs late?', 'Are milestone updates dated and logged?'] },
      { name: 'Reporting', why: 'Funders judge you on numbers that must match every time.',
        fix: 'Every funder report is rebuilt by hand and the numbers drift between versions. Report from live records by startup and cohort, and track the hours each report takes. Orbit generates the report from the same records every time.',
        questions: ['Could you hand a funder an outcomes report today without rebuilding the numbers by hand?', 'Do you know how many staff hours your last report took?', 'Could you show revenue by startup and by cohort?', 'Could you show jobs created by startup and by cohort?', 'Are the numbers the same in every report you send?'] },
      { name: 'Alumni', why: 'Graduates are your long-term evidence and your next funding case.',
        fix: 'Once a startup graduates the trail goes cold, and you lose the funding and jobs story. Keep tracking graduates and record what they raise. Orbit keeps alumni in the same record as current startups.',
        questions: ['Do you track startups after they graduate?', 'Do you know how much funding your alumni have raised?'] },
      { name: 'Data and access', why: 'Founder documents are sensitive. Access should be a decision, not an accident.',
        fix: 'Founder documents in personal email and chat leave with the person who holds them. Control who sees what, keep an access trail and store files in one place. Orbit gives role-based access and an audit trail.',
        questions: ['Is there a record of who opened or changed a document?', 'If a key staff member left tomorrow, could the team carry on from the records?', 'Could you show that founder documents are kept out of personal email and chat?'] },
    ],
    faq: [...common('the test'), { q: 'Is this an official assessment?', a: 'No. It is not an official Atal Innovation Mission or NITI Aayog assessment, and LabelNest is not affiliated with them. It checks how well your records could answer the questions funders and assessments ask.' }],
  },
  {
    id: 'assessment-readiness-check', audience: 'incubators', title: 'Assessment Readiness Check', product: 'orbit',
    hook: 'If a funder or a government assessment asked for your outcomes tomorrow, could you answer from your records?',
    measures: 'How ready your records are for assessments of incubators: outcomes, process records and inputs, in 10 questions.',
    metaTitle: 'Assessment Readiness Check: free incubator test', metaDescription: 'Could your incubator answer a funder or government assessment from its records? Ten questions, a band, your biggest gaps. Free, no sign-up.',
    cta: { primary: 'Start a 7-day Orbit trial', secondary: 'Book a 20-minute walkthrough' },
    ownQuestions: true, assessmentNotice: true,
    bands: [
      { upTo: 7, label: 'Not assessment-ready', line: 'Key numbers would have to be gathered by hand and may not match. Start with outcomes.', tone: 'low' },
      { upTo: 14, label: 'Partly ready', line: 'You can answer some questions from records and must chase the rest.', tone: 'mid' },
      { upTo: 20, label: 'Assessment-ready', line: 'Most answers sit in your records. Keep them current and compare against peers.', tone: 'high' },
    ],
    areas: [
      { name: 'Outcomes', why: 'Survival, funding raised, revenue and jobs are what assessments look for.',
        fix: 'Outcome numbers rebuilt from memory before every assessment rarely match the last report. Record survival, follow-on funding, revenue, jobs and IP per startup as they happen. Orbit keeps these on each startup record and rolls them up by cohort.',
        questions: ['Can you state how many incubated startups are still active, from records?', 'Do you know the follow-on funding raised by your startups, during and after incubation?', 'Can you show revenue and jobs created by your startups?', 'Do you record patents, trademarks or other IP filed by your startups?'] },
      { name: 'Process records', why: 'How you select and support startups must be provable.',
        fix: 'If selection decisions and mentoring hours are not written down, you cannot prove how you work. Log each application decision, mentor hour, workshop and demo day. Orbit logs all of these against the startup.',
        questions: ['Are your selection criteria written and every application decision recorded?', 'Are mentoring hours logged against each startup?', 'Do you record workshops, demo days and investor meetings with attendance?'] },
      { name: 'Inputs records', why: 'Grants, space and governance are part of the picture too.',
        fix: 'Grants received, facility use and board reviews are usually kept in separate files, if at all. Keep a dated register for now. Orbit does not cover these inputs today; they are coming in Orbit v2.0.',
        questions: ['Do you keep a record of grants and funds received, by source and date?', 'Do you track how much of your space and facilities is actually used?', 'Are board or governance reviews minuted and stored with dates?'] },
    ],
    faq: [...common('the check'), { q: 'Is this an official assessment?', a: 'No. It is not an official Atal Innovation Mission or NITI Aayog assessment, and LabelNest is not affiliated with them. The questions are LabelNest\u2019s own.' }],
  },
  {
    id: 'fund-operations-score', audience: 'funds', title: 'Fund Operations Score', product: 'command',
    hook: 'Is your fund LP-ready, or LP-ready after a week of rebuilding?',
    measures: 'How well your fund runs its deal pipeline, investment committee records, portfolio monitoring, LP reporting, capital calls and documents, in 20 questions.',
    metaTitle: 'Fund Operations Score: free test for funds', metaDescription: 'Score how your fund runs in 20 questions. Get a band, your three biggest gaps and one fix for each. Free, five minutes, no sign-up.',
    cta: { primary: 'Start a Command trial', secondary: 'Book a 20-minute walkthrough' },
    bands: [
      { upTo: 15, label: 'High operational risk', line: 'Deals, decisions and numbers live in files. An LP question or a key departure would expose it.', tone: 'low' },
      { upTo: 30, label: 'Patchy', line: 'Core steps work but reporting and records depend on manual effort.', tone: 'mid' },
      { upTo: 40, label: 'LP-ready', line: 'Your fund runs from clean records. Next: speed up reporting and show performance from one source.', tone: 'high' },
    ],
    areas: [
      { name: 'Deal pipeline', why: 'Every deal, owner and pass reason in one place.',
        fix: 'Deals tracked across inboxes and sheets lose their history, including why you passed. Keep one pipeline with stage, owner, source and pass reason. Command gives you one pipeline with timings per stage.',
        questions: ['Is every deal in one pipeline with a stage and an owner?', 'Can you see why each deal was passed on?', 'Do you know how long deals sit in each stage?', 'Is the sourcing channel recorded for every deal?'] },
      { name: 'Investment committee', why: 'Decisions should be retrievable years later.',
        fix: 'IC memos and votes scattered across email make decisions hard to defend later. Store memos, votes and the checklist on the deal record. Command keeps the full decision history per deal.',
        questions: ['Are IC memos and votes stored with the deal record?', 'Can you pull the decision history for any deal?', 'Do you use the same diligence checklist across deals?'] },
      { name: 'Portfolio monitoring', why: 'Know who has reported and who has gone quiet.',
        fix: 'Updates arriving by email at random times mean you chase instead of monitor. Set a schedule, store updates by company and date, and alert on misses. Command collects updates on a schedule and flags late ones.',
        questions: ['Do portfolio companies send updates on a fixed schedule?', 'Are updates stored by company and date?', 'Can you see key metrics for every portfolio company on one screen?', 'Do you get alerted when a company misses an update?'] },
      { name: 'LP reporting', why: 'The quarterly pack is the moment LPs judge you.',
        fix: 'Rebuilding the LP report from spreadsheets each quarter costs days and invites errors. Compute performance from one source and share documents on request without email chains. Command produces the LP report from live portfolio data.',
        questions: ['Can you produce an LP report without rebuilding it from spreadsheets?', 'Is the quarterly LP report ready within a few days of quarter end?', 'Are fund performance numbers computed from one source?', 'Can LPs get documents on request without email chains?'] },
      { name: 'Capital calls', why: 'Commitments, calls and distributions must reconcile at any date.',
        fix: 'Capital activity spread over sheets makes reconciliation a manual project. Track calls and distributions per LP in one ledger. Command reconciles commitments, calls and distributions at any date.',
        questions: ['Are capital calls and distributions tracked per LP in one place?', 'Can you reconcile commitments, calls and distributions at any date?'] },
      { name: 'Documents and compliance', why: 'Find any document in minutes, never miss a deadline.',
        fix: 'Fund documents in shared drives with no versions or reminders are a compliance risk. Keep version history, controlled access and filing reminders together. Command stores fund documents with versions and deadline reminders.',
        questions: ['Are fund documents stored with version history and controlled access?', 'Do you track filing deadlines with reminders?', 'Could a new team member find any fund document in minutes?'] },
    ],
    faq: common('the test'),
  },
  {
    id: 'portfolio-reporting-check-fund', audience: 'funds', title: 'Portfolio Reporting Check for funds', product: 'command',
    hook: 'Do your portfolio companies send what you need, on time, in a form you can compare?',
    measures: 'How reliably you collect, store, compare and use portfolio company reports, in 10 questions.',
    metaTitle: 'Portfolio Reporting Check for funds: free test', metaDescription: 'Do your portfolio companies report on time, in a form you can compare? Ten questions, a band and your biggest gaps. Free, no sign-up.',
    cta: { primary: 'Start a Command trial', secondary: 'Book a 20-minute walkthrough' },
    bands: [
      { upTo: 7, label: 'Reports are chased by hand', line: 'You spend time asking, waiting and reformatting. Numbers are hard to compare.', tone: 'low' },
      { upTo: 14, label: 'Partly in place', line: 'You have a rhythm but not a system. Comparison and LP output still need rework.', tone: 'mid' },
      { upTo: 20, label: 'Reliable', line: 'Reports arrive, are stored and compare cleanly.', tone: 'high' },
    ],
    areas: [
      { name: 'Process', why: 'A clear ask gets a clean answer.',
        fix: 'Without a standard template and a due date, every company reports differently and late. Send one template, explain why each metric matters and set a quarterly date. Command collects reports against that schedule.',
        questions: ['Do you send portfolio companies a standard reporting template?', 'Do you tell companies in advance which metrics you need and why?', 'Do reports arrive by a set date each quarter?'] },
      { name: 'Storage', why: 'A report you cannot find is a report you did not get.',
        fix: 'Reports kept in inboxes cannot be searched by company and period, and lateness stays invisible. Store by company and period and see who is late today. Command shows late companies at a glance.',
        questions: ['Are reports stored by company and period in one place?', 'Can you see today which companies are late?'] },
      { name: 'Comparison', why: 'Metrics only help if they mean the same thing everywhere.',
        fix: 'If revenue and burn are defined differently per company, comparison is guesswork. Fix one definition for each metric and compare across the portfolio. Command applies one metric dictionary to every company.',
        questions: ['Can you compare the same metric across companies?', 'Are metrics defined the same way for every company, for example revenue and burn?'] },
      { name: 'Follow-up', why: 'Feedback is why founders keep reporting.',
        fix: 'Companies stop reporting when nothing comes back. Reply to each report with a short note or question. Command keeps the thread against each report.',
        questions: ['Do you give companies feedback after they report?'] },
      { name: 'Output', why: 'Reporting should feed the LP pack without rework.',
        fix: 'Chasing reports and rebuilding the LP pack by hand eats team hours every quarter. Measure the hours and build the LP report straight from portfolio data. Command builds LP output from the stored reports.',
        questions: ['Can you build the LP report from portfolio data without rework?', 'Do you know how many hours your team spends chasing reports each quarter?'] },
    ],
    faq: common('the check'),
  },
  {
    id: 'portfolio-reporting-check-company', audience: 'founders', title: 'Portfolio Reporting Check for companies', product: 'ascent',
    hook: 'If an investor asked for your numbers today, how fast could you send them?',
    measures: 'How ready your numbers, updates and documents are for investors, in 10 questions.',
    metaTitle: 'Portfolio Reporting Check: free founder test', metaDescription: 'How report-ready are you for your investors? Ten questions, a band and your biggest gaps, with a fix for each. Free, five minutes, no sign-up.',
    cta: { primary: 'Start a free 7-day Ascent evaluation', secondary: 'Book a 20-minute walkthrough' },
    bands: [
      { upTo: 7, label: 'Not report-ready', line: 'Numbers take days to assemble and live with one person. Investors will notice.', tone: 'low' },
      { upTo: 14, label: 'Partly report-ready', line: 'The basics exist. Speed, consistency and early warnings need work.', tone: 'mid' },
      { upTo: 20, label: 'Report-ready', line: 'You can answer investors quickly and consistently.', tone: 'high' },
    ],
    areas: [
      { name: 'Metrics', why: 'Know what investors want and have it close.',
        fix: 'If you cannot produce monthly revenue, costs, cash and runway in a day, every investor request becomes a scramble. Agree the metrics with investors and keep them current. Ascent keeps your investor-ready numbers in one place.',
        questions: ['Do you know which metrics your investors want each quarter?', 'Can you produce monthly revenue, costs and cash in under a day?', 'Do you know your runway in months?'] },
      { name: 'One set of numbers', why: 'Every investor should see the same truth.',
        fix: 'Different numbers sent to different investors destroy trust, and a founder-only report is a key-person risk. Keep one shared set that someone else can also produce. Ascent holds one shared set of numbers.',
        questions: ['Do you keep one up-to-date set of numbers that you share with every investor?', 'Can someone other than the founder produce the report?'] },
      { name: 'Updates', why: 'Regular, honest updates build the next round.',
        fix: 'Irregular updates and late bad news cost trust. Send updates on a fixed schedule and flag problems before investors ask. Ascent schedules your investor updates.',
        questions: ['Do you send investor updates on a fixed schedule?', 'Do you flag problems to investors early, before they ask?'] },
      { name: 'Documents', why: 'Diligence starts with finding the cap table.',
        fix: 'Scattered documents slow every diligence request. Keep the cap table and key documents in one organised place. Ascent gives you a data room that is always ready.',
        questions: ['Can you produce your cap table when asked?', 'Are your key documents in one organised place?'] },
      { name: 'Customers', why: 'Retention is the strongest proof you have.',
        fix: 'Not tracking top customers and retention leaves your best proof untold. Track the top customers and their retention each month. Ascent includes customer and retention tracking in your investor report.',
        questions: ['Do you track your top customers and retention?'] },
    ],
    faq: common('the check'),
  },
  {
    id: 'state-ecosystem-scorecard', audience: 'state-bodies', title: 'State Ecosystem Scorecard', product: 'orbit',
    hook: 'Can you tell your minister, in a day, how the state\u2019s startups are really doing?',
    measures: 'How clearly a state or regional body can see, fund, support and measure its startup ecosystem, in 17 questions.',
    metaTitle: 'State Ecosystem Scorecard: free state test', metaDescription: 'Can your state see, fund and measure its startup ecosystem? 17 questions, a band and your biggest gaps. Free, five minutes, no sign-up.',
    cta: { primary: "Get a free benchmark of your state's incubators", secondary: 'Book a 20-minute walkthrough' },
    ownQuestions: true, assessmentNotice: true,
    bands: [
      { upTo: 12, label: 'Low visibility', line: 'Data sits with individual incubators in different formats. Statewide answers take weeks.', tone: 'low' },
      { upTo: 24, label: 'Partial', line: 'You can see parts of the picture. Comparison and outcomes are the gaps.', tone: 'mid' },
      { upTo: 34, label: 'Strong', line: 'You hold the state picture and can show outcomes quickly.', tone: 'high' },
    ],
    areas: [
      { name: 'Visibility', why: 'You cannot manage what you cannot see.',
        fix: 'When each incubator reports in its own format, a statewide number takes weeks and cannot be compared. Agree one format and see every incubator\u2019s startups by stage. Orbit gives every incubator the same records, rolled up for you.',
        questions: ["Do you know how many startups are active across the state's incubators today?", 'Can you see startup stage by incubator?', 'Do all incubators report to you in the same format?', 'Can you compare incubators on outcomes?', 'Can you compile a statewide report in under a week?'] },
      { name: 'Funding', why: 'Public money should be traceable to outcomes.',
        fix: 'Without per-startup tracking of funds and follow-on capital, you cannot show what the money produced. Track disbursements, follow-on rounds and mentor coverage. Orbit ties funding and mentoring to each startup.',
        questions: ['Do you track funds disbursed per startup?', 'Do you know which startups raised follow-on funding?', 'Can you see mentor coverage across incubators?'] },
      { name: 'Capacity', why: 'Strong incubators multiply your investment.',
        fix: 'Incubators with no shared templates or training run very differently, and weak ones go unseen. Share standards and track how well each centre is used. Orbit gives the state one view across centres.',
        questions: ['Do you train incubator managers on operations?', 'Do you share common templates and standards with incubators?', 'Do you track how well each incubator is used?'] },
      { name: 'Outcomes', why: 'Jobs and survival are what ministries ask about.',
        fix: 'If jobs and survival are not tracked, outcome questions from the ministry take weeks to answer. Track jobs created and survival after two years. Orbit reports outcomes across the ecosystem.',
        questions: ['Do you track jobs created by supported startups?', 'Do you know how many startups survive two years after support?', 'Can you show outcomes to your ministry or board within a day?'] },
      { name: 'Data', why: 'State data should belong to the state.',
        fix: 'Data held by one person or one incubator is lost when they move on, and privacy rules go unwritten. Hold state data centrally with controlled access and a founder privacy policy. Orbit keeps ownership with the state and controls access per incubator.',
        questions: ['Is state startup data held by the state, not by one person or one incubator?', 'Can you control which incubator sees which data?', 'Do you have a clear policy for founder data privacy?'] },
    ],
    faq: [...common('the scorecard'), { q: 'Is this an official assessment?', a: 'No. It is not an official assessment by any government body, and LabelNest is not affiliated with AIM, NITI Aayog, DST, DBT or DPIIT.' }],
  },
  {
    id: 'fundability-score', audience: 'founders', title: 'Fundability Score', product: 'ascent',
    hook: 'Would an investor meeting go well today? Find the weak spots before they do.',
    measures: 'How ready your numbers, story, moat and proof are for investor meetings, in 12 questions.',
    metaTitle: 'Fundability Score: free startup test', metaDescription: 'How fundable is your startup? 12 questions, a band and your three biggest gaps, with a fix for each. Free, five minutes, no sign-up.',
    cta: { primary: 'Start a free 7-day Ascent evaluation', secondary: 'Book a 20-minute walkthrough' },
    bands: [
      { upTo: 8, label: 'Not yet fundable', line: 'The core investor questions are not answerable yet. Fix these before you pitch.', tone: 'low' },
      { upTo: 16, label: 'Close', line: 'You have a base. A few specific gaps would stop a good meeting.', tone: 'mid' },
      { upTo: 24, label: 'Ready for investor meetings', line: 'You can answer the questions investors ask. Sharpen proof and move.', tone: 'high' },
    ],
    areas: [
      { name: 'Financial metrics', why: 'Investors start with the numbers.',
        fix: 'If monthly revenue, runway and unit economics are not at your fingertips, trust drops in the first five minutes. Track them monthly. Ascent turns your numbers into an investor-ready view.',
        questions: ['Do you track revenue and costs every month?', 'Do you know your runway in months?', 'Do you know the unit economics of one customer?'] },
      { name: 'Clarity', why: 'If they cannot repeat it, they cannot back it.',
        fix: "A story a stranger cannot repeat is not forwardable. Say who pays, for what and how you earn, in one sentence. Ascent's pitch tools help tighten the story.",
        questions: ['Can a stranger repeat what you do after hearing it once?', 'Can you say who pays, for what, and how you earn in one sentence?'] },
      { name: 'Pricing and moat', why: 'Retention under pressure is the real test.',
        fix: 'If customers would leave on a price cut, there is no moat yet. Build lock-in through workflow, data or relationships. Ascent helps you articulate and evidence your moat.',
        questions: ['If a competitor halved their price tomorrow, would your customers stay?', 'Do customers face lock-in through workflow, data or relationships?'] },
      { name: 'Uniqueness', why: 'What is hard to copy in 18 months?',
        fix: 'Without a named edge, you look like everyone else in the room. Name what is hard to copy, a niche or a distribution advantage. Ascent shows how investors rate your edge.',
        questions: ['Can you name what is hard to copy in the next 18 months?', 'Do you have a niche or a distribution edge?'] },
      { name: 'Proof', why: 'Paying customers beat every projection.',
        fix: 'Claims without paying customers or retention are only claims. Collect proof and measure retention. Ascent packages your proof for investors.',
        questions: ['Do you have paying customers or repeat usage?', 'Do you measure retention?'] },
      { name: 'Tech health', why: 'Diligence will ask who owns the code.',
        fix: "Undocumented or externally owned core tech delays or kills a deal. Document the product and make sure the company owns it. Ascent's data room keeps it ready for diligence.",
        questions: ['Is your core product documented and owned by the company?'] },
    ],
    faq: common('the test'),
  },
]

export const CALCULATOR = {
  id: 'spreadsheet-cost-calculator',
  audience: 'incubators' as AudienceId,
  title: 'Spreadsheet Cost Calculator',
  product: 'orbit' as ProductId,
  hook: 'What is your spreadsheet really costing you each year?',
  measures: 'Six inputs turn the hours your team spends updating and chasing into hours and rupees lost per year.',
  metaTitle: 'Spreadsheet Cost Calculator: free tool',
  metaDescription: 'Six numbers show how many hours and how many rupees your centre loses each year to spreadsheets and chasing. Free, no sign-up.',
  cta: { primary: 'Start a 7-day Orbit trial', secondary: 'Book a 20-minute walkthrough' },
  faq: [
    { q: 'How is it calculated?', a: '(staff hours per week x 52) plus (reports per year x hours per report), then multiplied by your cost per staff hour in rupees.' },
    { q: 'Is anything saved?', a: 'No. Nothing is stored unless you choose to email yourself the working.' },
  ] as ToolFaq[],
}

export const TOOL_BY_ID: Record<string, ToolConfig> = Object.fromEntries(TOOLS.map((t) => [t.id, t]))
export const toolsForAudience = (a: AudienceId): ToolConfig[] => TOOLS.filter((t) => t.audience === a)
export const AUDIENCE_IDS = Object.keys(AUDIENCES) as AudienceId[]

/** Opening lines per audience. Shown on pages and in emails. */
export const EDGE: Record<AudienceId, { head: string; body: string }> = {
  'state-bodies': { head: 'An ecosystem run on spreadsheets is a two-edged sword.', body: 'It cuts in your favour today. The day it turns, it hurts the hand that holds it: a ministry or board question you cannot answer, a centre that left no records, a number that does not match.' },
  incubators: { head: 'Spreadsheets got your centre this far. They are also the other edge.', body: 'The funder who asks for outcomes by cohort, or the colleague who leaves with the file, is when the sheet stops helping.' },
  funds: { head: 'The sheet that ran Fund I will not survive Fund III and an LP audit.', body: 'It works while the fund is small. It fails when someone asks for a number you cannot trace.' },
  founders: { head: 'The numbers in your head got you the first cheque.', body: 'Investors will ask for them in writing, on one page, the same every time.' },
}
export const SHIFT = {
  head: 'Spreadsheets and stand-alone tools help you today. As data use grows, there will be nothing connected to analyse.',
  body: "Scattered files cannot feed the analysis everyone will soon expect. India's next big ecosystem will be built by the people who start keeping their data in one place now.",
}

/** Groups: what a group of each type sends by default. Tools in this hub only; Ascent's own tools join in a later change. */
export const GROUP_TYPES = ['State body', 'Incubator', 'Fund', 'Other'] as const
export type GroupType = (typeof GROUP_TYPES)[number]
export const GROUP_DEFAULT_TOOLS: Record<GroupType, string[]> = {
  'State body': ['incubator-operations-score'],
  Incubator: ['fundability-score', 'investor-readiness-score'],
  Fund: ['portfolio-reporting-check-company'],
  Other: [],
}


/** Short FAQ shown (and marked up) on each audience page. */
export const AUDIENCE_FAQ: Record<AudienceId, Array<{ q: string; a: string }>> = {
  incubators: [
    { q: 'How long do the incubator tests take?', a: 'About five minutes each. The Spreadsheet Cost Calculator takes about one minute.' },
    { q: 'Do I need an account?', a: 'No. You see your score and band straight away. The full report, with every area and your three biggest gaps, opens when you give your email.' },
    { q: 'Can I send a test to my startups or centres?', a: 'Yes. Create a group link, share it, and see combined results once at least three people have answered.' },
    { q: 'Is this an official assessment?', a: 'No. It is not an official AIM or NITI Aayog assessment, and LabelNest is not affiliated with AIM, NITI Aayog, DST, DBT or DPIIT. The tests check your records against the questions assessments tend to ask.' },
  ],
  funds: [
    { q: 'How long do the fund tests take?', a: 'About five minutes each.' },
    { q: 'Who sees my answers?', a: 'Only you. A group sender sees combined totals once three people have answered, never individual answers.' },
    { q: 'Can I check how my portfolio companies report?', a: 'Yes. Send the founder version of the Portfolio Reporting Check to your companies as a group link.' },
  ],
  'state-bodies': [
    { q: 'Who is this for?', a: 'State and regional bodies, and any public or private group that manages several incubators, such as a university network, a corporate programme or a foundation. You can test the ecosystem as a whole, the centres you run or fund, and the startups they back, each with its own test.' },
    { q: 'Do I need an account?', a: 'No. Scores show straight away. The full report opens when you give your email.' },
    { q: 'How do I test many centres at once?', a: 'Create a group link, send it to your centres, and see the combined picture once three have answered.' },
    { q: 'Is this an official assessment?', a: 'No. It is not an official assessment by any government body, and LabelNest is not affiliated with AIM, NITI Aayog, DST, DBT or DPIIT.' },
  ],
  founders: [
    { q: 'What do the founder tests cover?', a: 'How fundable you are, and how ready your numbers and reporting are for investors.' },
    { q: 'Do I need to share my data?', a: 'No. You only answer questions. Your result page is private to you.' },
    { q: 'Are there other free founder tools?', a: 'Yes. The Ascent tools: investor readiness score, pitch deck analyzer, founder market fit and product market fit.' },
  ],
}
