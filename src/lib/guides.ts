// How-to guides shown on each product's demo page. Customer copy only: what to do and where, in the order you do it.
// `video` and `chapter` point at the part of a demo that shows the task; the button is hidden if the chapter is not found.

export interface GuideTask {
  title: string
  steps: string[]
  video?: string
  chapter?: string
}

const task = (title: string, video: string, chapter: string, ...steps: string[]): GuideTask => ({ title, video, chapter, steps })

export const GUIDES: Record<string, GuideTask[]> = {
  labelnest: [
    { title: 'Choose where to start', steps: ['Founders: start with Ascent to build your data room and see your readiness level.', 'Fund managers: start with Command to run your fund.', 'Incubators and accelerators: start with Orbit to run your programme.', 'To research firms, funds and companies, open Atlas. To buy or sell data, open Exchange.'] },
    { title: 'Connect the products', steps: ['A founder keeps one set of answers in Ascent and applies with it on Connect.', 'A portfolio company that accepts your invitation shares its figures from Ascent into your Command portfolio.', 'A programme follows its cohort from Orbit, with each startup keeping its own data room.', 'A fund can open its portfolio in Sentinel to check investment and AI risk.'] },
  ],
  atlas: [
    task('Find a firm, fund, company or person', 'atlas-walkthrough', 'Start with a question', 'Type a name in the search box, or ask a question in your own words.', 'Or pick a starting point, such as find relevant capital, compare entities or monitor activity.', 'Open a result to see its profile.'),
    task('Build a list of capital managers, funds or capital providers', 'atlas-walkthrough', 'Capital managers', 'Open the list you need from the menu.', 'Search by name, strategy, sector or location, and filter by type, geography, region and size.', 'Unlock the list for a day to see every column and export it, or unlock a single profile.'),
    task('Prepare for a meeting with a firm', 'atlas-walkthrough', 'Capital managers', 'Open the firm and read the two lines at the top.', 'Open Funds to see how large the latest one is.', 'Open Portfolio for companies close to yours, then People to see who you are likely to meet.', 'Press Add to list to keep the firm, or Track to be told when something changes.'),
    task('Follow what changes in a market', 'atlas-walkthrough', 'Market Pulse', 'Open Pulse.', 'Choose the feed, fundraises, news, movers, sectors or deals.', 'Filter by source, type, stage, deal size, region, country and date.'),
    task('Find companies that fit your thesis', 'atlas-walkthrough', 'Deal Discovery', 'Open Deal Discovery and set your thesis: the sectors, countries and stages you back.', 'Filter for recently funded, recently added or actively raising.', 'Save the search and return to it to see who is new.'),
    task('Keep watch on firms you care about', 'atlas-walkthrough', 'Keep watch', 'Save firms, funds and people into lists.', 'Turn on alerts to hear when they change.', 'Compare up to three side by side.'),
  ],
  ascent: [
    task('See your readiness level', 'ascent-walkthrough', 'Your readiness level', 'Sign in to Ascent. Your level from zero to nine is on the first page.', 'Open any area to see what the level means and what the next one asks for.', 'State the level that is true today, or mark an area that does not apply to your business.', 'Ask a named reviewer to confirm a level.'),
    task('Fill your data room', 'ascent-walkthrough', 'The data room', 'Open the data room and view it by readiness area or by section.', 'Fill the gap that raises your level first.', 'Accept or dismiss each update Kai suggests.'),
    task('Keep your documents in order', 'ascent-walkthrough', 'Documents and templates', 'Upload documents to the vault and choose who can see each one.', 'Check which required document is still missing.', 'Use the templates, filtered by your stage.'),
    task('Make and check a pitch deck', 'ascent-walkthrough', 'Pitch and prepare', 'Choose who the deck is for and how long it should be.', 'Generate it from your data room, or upload your own to have it scored against your answers.', 'Choose a specific investor to add the questions they are likely to ask.'),
    task('Share with investors', 'ascent-walkthrough', 'Sharing and selling', 'Turn on Listed so investors can find you.', 'Share your data room with the people you choose.', 'If you are selling the company or a stake, use the Deal Room for the teaser, memorandum and diligence.'),
    task('Run your cohort board (programme teams)', 'ascent-cohort-deal-flow', 'The deal board', 'Open the cohort board and read the funnel on Overview.', 'On Deal flow, each card is one startup with one investor.', 'Open a card to see consent and the introduction record, then move it to the next stage.', 'Export the funder summary from Reports.'),
  ],
  command: [
    task('See what needs you today', 'command-walkthrough', 'Home', 'Open Command and choose your fund in the side menu.', 'Read the fund numbers at the top, then the list of things that need you.', 'Press Open on a line to go straight to it.'),
    task('Run deals and investment committee votes', 'command-walkthrough', 'Deals', 'Add a company to the pipeline, or accept one from your apply link.', 'Track diligence with the checklist.', 'Record votes yourself, or create a link so each member votes on their own page without an account.', 'Find past decisions in the decision archive.'),
    task('Keep your portfolio up to date', 'command-walkthrough', 'Portfolio', 'Add a company yourself, or invite it.', 'Upload what a company sends, in whatever format, and confirm each figure.', 'Set alert limits, for example runway below a number of months.'),
    task('Check portfolio risk', 'command-walkthrough', 'Risk with Sentinel (beta)', 'Open the risk analyzer and run an analysis on your active portfolio.', 'Read the weakest area first.', 'Open the portfolio in Sentinel to go deeper.'),
    task('Manage investors, capital calls and reports', 'command-walkthrough', 'Investors', 'Keep each investor, commitment and capital account in one directory.', 'Set your fund terms once, and the waterfall splits each payout.', 'Create LP reports and the quarterly pack from the same entries.'),
    task('Stay ahead of filings', 'command-walkthrough', 'Compliance', 'Choose the fund country, fund category and first close date.', 'Read the calendar for your filings.', 'Add them all to tasks, so each one has an owner.'),
  ],
  orbit: [
    task('Start a programme', 'orbit-overview', 'Your day', 'Create the programme and build its application form.', 'Share the link.', 'Read applications as they arrive, move strong ones through rounds, and incubate those you select.'),
    task('Add mentors, partners and sponsors', 'orbit-walkthrough', 'Mentors and ecosystem', 'Publish a registration form and share its link.', 'Review each registration and export the list when you need it.', 'Give a mentor their own login and assign them to a startup.'),
    task('Support your founders', 'orbit-walkthrough', 'Founder support', 'Publish courses for founders to work through.', 'Run events and collect replies.', 'Gather open roles from your incubatees on one board.'),
    task('Track money and grants', 'orbit-walkthrough', 'Money', 'Record each grant when it arrives and earmark it.', 'Read budgeted, spent, sourced and disbursed on the Finance page.', 'Raise a grant proposal with its use and budget by phase.'),
    task('Meet reporting deadlines', 'orbit-walkthrough', 'Reports and compliance', 'Add the scheme, the period and the due date.', 'Upload the filing and mark it submitted.'),
    task('Invite your team and set roles', 'orbit-walkthrough', 'Admin settings', 'Open Settings, then Team and roles.', 'Invite a person and give them one or more roles.', 'Limit a programme manager to their own programmes if you need to.', 'Send mail through your own email account.'),
  ],
  connect: [
    task('Find and book a mentor', 'connect-founders', 'Search', 'Open Mentors. You can look around without an account.', 'Type your problem in plain words and Kai suggests mentors, with a reason for each.', 'Open a profile, choose the kind of session, then a day and time.'),
    task('Become a mentor', 'connect-mentors', 'Getting listed', 'Choose Connect, then Mentor.', 'Complete your profile, add a session type, set your weekly availability and sign the agreement.', 'Share your public profile link.'),
    task('Find investors for your company', 'connect-deal-scouting', 'For founders', 'Browse the open investment theses and filter by sector, stage and geography.', 'Apply with your Ascent data room.', 'Track each application in My applications.'),
    task('Post a thesis and review companies', 'connect-deal-scouting', 'For investors', 'Post your thesis with sectors, stage and cheque size, and add your own questions.', 'Open Deal Flow to see listed companies matched against it.', 'Shortlist, connect and move a company through your pipeline.'),
    task('List as a legal or compliance partner', 'connect-legal-partners', 'Your listing', 'Apply through the partner application.', 'Say clearly what you do, your starting price and how quickly you reply.', 'Track each request from requested to completed.'),
  ],
  exchange: [
    task('Look inside a dataset before you buy', 'exchange-walkthrough', 'Looking inside', 'Open Datasets and press View on a card.', 'Check the columns and the masked sample.', 'Download the sample file where one is offered.'),
    task('Buy datasets and reports', 'exchange-walkthrough', 'Buying', 'Press Purchase Dataset, or Add to cart to buy several together.', 'Apply a coupon if you have one and pay once.', 'Larger datasets are priced per deal: chat or talk to our team.'),
    task('Make an offer and protect the deal', 'exchange-walkthrough', 'Protecting a deal', 'Press Chat or make an offer to open a private thread with the seller.', 'Set up escrow on the deal and fund it.', 'Approve each milestone to release payment.'),
    task('Ask for data you cannot find', 'exchange-walkthrough', 'Asking for what you need', 'Open New Request.', 'Describe the data: title, type, format, description, budget and timeline.', 'Compare the responses in one place.'),
    task('Sell your data', 'exchange-walkthrough', 'Selling your data', 'Complete verification.', 'Open New Listing and describe what is inside, with a safe sample.', 'Set the price and follow your listing under My Listings.'),
  ],
  sentinel: [
    task('Add your companies', 'sentinel-investment-risk', 'Your companies', 'Open Portfolio.', 'Add one company at a time, paste rows from a spreadsheet, or upload a file.', 'Check the preview, then save.'),
    task('Read the five investment checks', 'sentinel-investment-risk', 'Your portfolio at a glance', 'Choose the fund at the top.', 'Read what needs you, then the five scores out of one hundred. Higher is safer.', 'Open a check to see why it scored that way.'),
    task('Check valuation marks', 'sentinel-investment-risk', 'Check two: valuation', 'Record each company’s annual revenue and your current mark.', 'Open Valuation and press Compute.', 'For each flagged company, record the basis for your mark or change it.'),
    task('Send a risk report', 'sentinel-investment-risk', 'The report', 'Open Reports and the portfolio risk report.', 'Fill in an owner and date for each action.', 'Save it as a PDF, in full or in two pages.'),
    task('Keep a register of your AI systems', 'sentinel-ai-risk', 'Adding a system', 'Open AI Risk and add a system in five short steps.', 'Open the system to read its audit.', 'After a fix, assess it again and see whether the score moved.'),
  ],
}
