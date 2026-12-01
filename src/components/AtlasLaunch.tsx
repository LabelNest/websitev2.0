import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import PortalMock from '@/components/PortalMock'
import SlideCarousel from '@/components/SlideCarousel'
import { getAtlasStats, getPlans, inr, usd, num, unlockPrice } from '@/lib/plans'

// The Atlas launch announcement, rendered by /announcements/atlas-what-you-can-do.

const ATLAS_URL = 'https://atlas.labelnest.in'

const CSS = `
.at-hero{padding:96px 0 0;overflow:hidden}
.at-hero-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.4fr);gap:48px;align-items:center}
.at-hero h1{font-size:clamp(40px,5vw,70px)}
@media (max-width:980px){.at-hero-grid{grid-template-columns:1fr}.at-hero-grid>div:first-child{padding-bottom:40px!important}}
.at-shot{border:1px solid rgba(233,228,216,.22);box-shadow:0 50px 90px -40px rgba(0,0,0,.7);line-height:0;background:#fff;margin-bottom:-56px;position:relative;z-index:2}
.at-band{background:var(--surface);border-top:1px solid var(--text);border-bottom:1px solid var(--border);padding-top:56px}
.at-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 24px;padding:34px 0 44px}
@media (max-width:700px){.at-stats{grid-template-columns:repeat(2,1fr)}}
.at-stats .n{font-family:var(--font-serif),serif;font-size:clamp(30px,3.2vw,42px);line-height:1;color:var(--text);white-space:nowrap}
.at-stats .l{font-size:14px;color:var(--text3);margin-top:8px}
.at-nav{position:sticky;top:64px;z-index:30;background:var(--nav-bg);backdrop-filter:blur(10px);border-bottom:1px solid var(--border)}
.at-nav .ln-wrap{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-block:10px}
.at-nav a{flex:0 0 auto;font:600 13.5px var(--font-sans),sans-serif;color:var(--text2);text-decoration:none;padding:8px 14px;border:1px solid transparent}
.at-nav a:hover{border-color:var(--bord2);color:var(--text)}
.at-jobs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));border-top:1px solid var(--text)}
.at-jobs a{display:block;padding:32px 32px 36px 0;border-bottom:1px solid var(--border);text-decoration:none;color:inherit}
.at-jobs a:hover h3{text-decoration:underline}
.at-jobs .no{font:600 12px var(--font-sans),sans-serif;letter-spacing:.14em;color:var(--pink)}
.at-jobs h3{font-family:var(--font-serif),serif;font-weight:400;font-size:34px;line-height:1.1;color:var(--text);margin:10px 0 12px}
.at-jobs p{margin:0;font-size:16.5px;line-height:1.6}
.at-job{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.5fr);gap:56px;align-items:start}
@media (max-width:980px){.at-job{grid-template-columns:1fr;gap:32px}}
.at-pts{margin:24px 0 0;padding:0;list-style:none;display:grid;gap:14px}
.at-pts li{padding-left:24px;position:relative;font-size:16.5px;line-height:1.6;color:var(--text2)}
.at-pts li::before{content:"";position:absolute;left:0;top:.8em;width:12px;border-top:2px solid var(--brass-line)}
.at-pts b{color:var(--text)}
.at-tour{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,480px),1fr));gap:56px 48px}
.at-tour h3{font-family:var(--font-serif),serif;font-weight:400;font-size:30px;line-height:1.12;color:var(--text);margin:20px 0 8px}
.at-tour p{margin:0;font-size:16.5px;line-height:1.65;color:var(--text2)}
.ln-night .at-tour h3{color:var(--onnight)}
.at-shotl{border:1px solid var(--bord2);box-shadow:0 30px 60px -34px rgba(14,27,46,.35);line-height:0;background:#fff}
.at-tiers{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:0;border-top:1px solid var(--text);margin-top:30px}
.at-tiers>div{padding:22px 24px 26px 0;border-bottom:1px solid var(--border)}
.at-tiers b{display:block;font-family:var(--font-serif),serif;font-weight:400;font-size:23px;color:var(--text);margin-bottom:6px}
.at-tiers span{font-size:15px;line-height:1.55;color:var(--text2)}
.at-split{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:56px;align-items:center}
.at-price{width:100%;border-collapse:collapse;margin-top:26px}
.at-price th,.at-price td{text-align:left;padding:14px 12px 14px 0;border-bottom:1px solid var(--border);font-size:16px}
.at-price th{font:600 12px var(--font-sans),sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--text3)}
.at-price td:first-child{font-family:var(--font-serif),serif;font-size:22px;color:var(--text)}
.at-faq details{border-top:1px solid var(--border);padding:18px 0}
.at-faq details:last-child{border-bottom:1px solid var(--border)}
.at-faq summary{cursor:pointer;font-family:var(--font-serif),serif;font-size:22px;color:var(--text);list-style:none}
.at-faq summary::-webkit-details-marker{display:none}
.at-faq summary::after{content:"+";float:right;color:var(--pink)}
.at-faq details[open] summary::after{content:"–"}
.at-faq p{margin:12px 0 0;max-width:46em;line-height:1.65}
`

const mock = (id: string, alt: string) => <PortalMock id={id} alt={alt} />

const FAQ: [string, string][] = [
  ['What is Atlas?', 'Atlas is LabelNest’s private markets intelligence: capital managers, funds, capital providers, companies and people in one connected record, with every fact carrying where it came from. You search it, explore it, or ask it a question in plain English.'],
  ['Who is it for?', 'Fund managers raising capital, investors finding and screening deals, and analysts and researchers who need a sourced answer quickly. Founders meet it from the other side, through Ascent.'],
  ['How do credits work?', 'Browsing and searching work within your plan. Premium reads cost credits, and Intelligence Studio shows its price before you run: an Answer is 25 credits, a Brief 50, a Report 100, and a Custom request built by our team starts at 500. You pay only when you press Run.'],
  ['Where does the data come from?', 'Regulatory registers first, then filings, firm sites, press releases and primary documents. Every value is logged with its source, who set it and when, and reviews are recorded separately from the writing.'],
  ['What is the difference between Atlas, Ascent and Command?', 'Atlas is where an investor finds and researches. Ascent is the founder’s structured data room, with diligence questions answered before you ask. Command runs the fund: pipeline, portfolio and LP reports. They share one record.'],
  ['Can I add what I know?', 'Yes. Field Notes lets you add something we do not have in about a minute. Every approved note earns credits and passes the same review as our own changes.'],
]

export default async function AtlasLaunch() {
  const [s, { plans }] = await Promise.all([getAtlasStats(), getPlans()])
  const intel = ['atlas_basic', 'atlas_starter', 'atlas_growth', 'atlas_scale'].map((k) => [k, plans.intelligence[k]] as const).filter(([, p]) => p)
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Atlas by LabelNest', applicationCategory: 'BusinessApplication', url: 'https://labelnest.in/announcements/atlas-what-you-can-do', publisher: { '@type': 'Organization', name: 'LabelNest India Private Limited', url: 'https://labelnest.in' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <style>{CSS}</style>
      <Nav />
      <main className="ln-page">

        {/* Hero */}
        <section className="ln-night at-hero">
          <div className="ln-wrap at-hero-grid">
            <div style={{ paddingBottom: 110 }}>
              <p className="ln-eyebrow ln-rise">Announcement · 1 December 2026 · Atlas is open for business</p>
              <h1 className="ln-h1 ln-rise" style={{ ['--d' as string]: '.1s' }}>Find who to talk to. Find the deal. Get the answer.</h1>
              <p className="ln-lead ln-rise" style={{ margin: '24px 0 32px', maxWidth: '30em', ['--d' as string]: '.2s' }}>Most databases tell you how much they hold. Atlas is built around what you need to get done, and every fact in it carries its source.</p>
              <div className="ln-rise" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, ['--d' as string]: '.3s' }}>
                <a className="ln-btn light" href={ATLAS_URL} target="_blank" rel="noopener noreferrer">Open Atlas</a>
                <Link className="ln-btn lightline" href="/nestlens/pricing">See pricing</Link>
              </div>
            </div>
            <div className="at-shot">{mock('atlas-studio-report', 'A finished Intelligence Studio report: key numbers, rounds by city and the sources behind them')}</div>
          </div>
        </section>

        {/* Proof */}
        <section className="at-band">
          <div className="ln-wrap">
            <p className="ln-eyebrow" style={{ margin: 0 }}>Built on one connected record</p>
            <div className="at-stats">
              <div><div className="n">{s.entities}</div><div className="l">firms, companies and people</div></div>
              <div><div className="n">{s.funds}</div><div className="l">investment funds</div></div>
              <div><div className="n">{s.companies}</div><div className="l">companies</div></div>
              <div><div className="n">{s.people}</div><div className="l">people</div></div>
              <div><div className="n">7 million+</div><div className="l">source records</div></div>
              <div><div className="n">87,000+</div><div className="l">reviewed events</div></div>
            </div>
          </div>
        </section>

        <nav className="at-nav" aria-label="On this page">
          <div className="ln-wrap">
            <a href="#raise">Raising a fund</a><a href="#deals">Finding deals</a><a href="#research">Researching a market</a><a href="#tour">The full tour</a><a href="#trust">Where facts come from</a><a href="#suite">Atlas, Ascent, Command</a><a href="#plans">Plans and credits</a><a href="#faq">Questions</a>
          </div>
        </nav>

        {/* The three jobs */}
        <section className="ln-sec" style={{ paddingBottom: 0 }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow">What can you do with it</p>
            <h2 className="ln-h2" style={{ maxWidth: '16em', marginBottom: 44 }}>Built around the job you need done.</h2>
            <div className="at-jobs">
              <a href="#raise"><span className="no">01</span><h3>Raising a fund</h3><p>Find the capital providers who invest like you, and the path to reach them.</p></a>
              <a href="#deals"><span className="no">02</span><h3>Finding deals</h3><p>See companies before the round, with your thesis fit already shown.</p></a>
              <a href="#research"><span className="no">03</span><h3>Researching a market</h3><p>Ask in plain English. Get a report where every figure has its source.</p></a>
            </div>
          </div>
        </section>

        {/* Job 1 */}
        <section id="raise" className="ln-sec">
          <div className="ln-wrap at-job">
            <div style={{ position: 'sticky', top: 140 }}>
              <p className="ln-eyebrow">01 · Raising a fund</p>
              <h2 className="ln-h2">You do not need a longer list of investors.</h2>
              <p className="ln-lead" style={{ marginTop: 20 }}>You need the ones who invest like you, and a way to reach them.</p>
              <ul className="at-pts">
                <li><b>Find who fits.</b> Search capital providers by strategy, geography and size.</li>
                <li><b>See the path, not a list.</b> Start at a manager, open its funds, then the capital providers and partner firms connected to it, four steps out.</li>
                <li><b>Know how sure we are.</b> Confirmed links say a source states them. Inferred links are marked, so you know which to double check.</li>
                <li><b>Compare and keep watch.</b> Put up to three side by side, and get an alert when a record changes.</li>
              </ul>
            </div>
            <SlideCarousel label="Raising a fund" slides={[
              { node: mock('atlas-explore', 'Atlas Explore, searching in plain language'), title: 'Ask for who you are looking for', text: 'Type a firm, a fund or a person, or a plain question. Filter by type, sector and stage.' },
              { node: mock('atlas-path', 'The relationship explorer showing a path from a manager to a fund, a capital provider and a partner firm'), title: 'Follow the path to the right people', text: 'Manager, fund, capital provider, partner firm. Confirmed and inferred links are marked.' },
              { node: mock('atlas-lists', 'Compare up to three entities side by side with an alert'), title: 'Compare, then keep watch', text: 'Up to three side by side, and an alert the moment a record you follow changes.' },
            ]} />
          </div>
        </section>

        {/* Job 2 */}
        <section id="deals" className="ln-sec" style={{ background: 'var(--bg2)' }}>
          <div className="ln-wrap at-job">
            <div style={{ position: 'sticky', top: 140 }}>
              <p className="ln-eyebrow">02 · Finding deals</p>
              <h2 className="ln-h2">The best deals are found before the round.</h2>
              <p className="ln-lead" style={{ marginTop: 20 }}>By the time most deals reach you, someone else has seen them first. Deal Discovery is built to show you companies earlier.</p>
              <ul className="at-pts">
                <li><b>Set your thesis once.</b> Sector, country and stage. Every company on your list shows how well it fits.</li>
                <li><b>Companies before they raise.</b> Our network of programmes, applications and founders’ own data rooms puts them on your list early.</li>
                <li><b>Screen with AI.</b> A short read on fit and gaps for 25 credits, then add the good ones to a pipeline.</li>
                <li><b>Go to the source.</b> Ask for the founder’s structured data room, or an introduction. Diligence questions are answered before you ask.</li>
              </ul>
            </div>
            <SlideCarousel label="Finding deals" slides={[
              { node: mock('atlas-discovery-fit', 'Deal Discovery listing companies with their fit against a thesis'), title: 'Your thesis, set once', text: 'Every company shows its fit on sector, country and stage, and how it reached your list.' },
              { node: mock('atlas-discovery-screen', 'An AI screen showing fit, a short read and next actions'), title: 'Screen in seconds', text: 'A short read on strengths and gaps, then add to a pipeline, request the data room or ask for an introduction.' },
              { node: mock('atlas-discovery-pipeline', 'A pipeline board from watching to introduction'), title: 'A pipeline that moves', text: 'From watching to screening, a data room request and an introduction.' },
              { node: mock('ascent-questions', 'Diligence questions drafted for a founder across ten areas'), title: 'Diligence, answered before you ask', text: 'Ten areas, from market and traction to legal and investor-specific, with what the founder already has for each.' },
            ]} />
          </div>
        </section>

        {/* Job 3 */}
        <section id="research" className="ln-sec">
          <div className="ln-wrap at-job">
            <div style={{ position: 'sticky', top: 140 }}>
              <p className="ln-eyebrow">03 · Researching a market</p>
              <h2 className="ln-h2">Ask in plain English. Get the report.</h2>
              <p className="ln-lead" style={{ marginTop: 20 }}>A question that used to take days of research. Type it the way you would ask a colleague.</p>
              <ul className="at-pts">
                <li><b>See the plan first.</b> Intelligence Studio shows what it will look at and what it will cost, before it does anything.</li>
                <li><b>Choose the depth.</b> An Answer, a Brief, a Report, or a Custom request built by our team.</li>
                <li><b>Pay only when you press Run.</b> No charge for looking at the plan.</li>
                <li><b>Every figure has its source.</b> Open any number and see the records it was built from.</li>
              </ul>
            </div>
            <SlideCarousel label="Researching a market" slides={[
              { node: mock('atlas-studio-plan', 'Intelligence Studio showing its plan before it runs'), title: 'The plan comes first', text: 'What it will look at, how it will group the answer, and the cost, shown before you commit.' },
              { node: mock('atlas-studio-depth', 'Choosing the depth of an Intelligence Studio answer'), title: 'Choose the depth', text: 'Answer 25 credits, Brief 50, Report 100, Custom from 500. You pay only when you press Run.' },
              { node: mock('atlas-studio-report', 'A finished report with key numbers, a city chart and sources'), title: 'A report you can stand behind', text: 'Key numbers, charts, and the sources and method on the page. Early signals are kept apart from reviewed events.' },
            ]} />
          </div>
        </section>

        {/* Full tour */}
        <section id="tour" className="ln-sec ln-night">
          <div className="ln-wrap">
            <p className="ln-eyebrow">The full tour</p>
            <h2 className="ln-h2" style={{ maxWidth: '15em', marginBottom: 56 }}>Everything else inside Atlas.</h2>
            <div className="at-tour">
              {[
                ['atlas-markets', 'Markets and registers, side by side', 'Every register Atlas covers in one view, with how much of each is on Atlas. Slice by regulator, stage, sector or state, then open the matching profiles with the filter already applied.'],
                ['atlas-register', 'See how complete each register is', 'For each register: funds on Atlas against funds on the register, and the managers, portfolio companies and people behind them. Coverage is measured, not claimed.'],
                ['atlas-pulse', 'Market Pulse', 'Everything that changed in one place: fundraises, moves, deals, news and sector trends. Reviewed events and early signals are counted separately, never mixed.'],
                ['atlas-observatory', 'Observatory', 'Published research drawn from the record, with the method and sources on every page.'],
                ['atlas-notes', 'Field Notes', 'Know something we do not? Add it in about a minute. Every approved note earns credits and passes the same review as our own changes.'],
                ['atlas-unlocks', 'Unlocks, credits and exports', 'Unlock the full record with credits, and a higher plan makes every unlock cheaper. Export what you filtered, within your plan. Your balance is always on screen.'],
              ].map(([id, t, d]) => (
                <div key={id}>
                  <div className="at-shotl">{mock(id, t)}</div>
                  <h3>{t}</h3>
                  <p style={{ color: 'var(--mutenight)' }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust */}
        <section id="trust" className="ln-sec">
          <div className="ln-wrap at-split">
            <div>
              <p className="ln-eyebrow">Where every fact comes from</p>
              <h2 className="ln-h2">We do not publish a number we cannot trace.</h2>
              <p className="ln-lead" style={{ margin: '20px 0 0' }}>Open any field and read its history: where it came from, who set it, when it changed, and when it was last reviewed. The one who writes a value never marks it reviewed.</p>
              <div className="at-tiers">
                <div><b>Source</b><span>Registers, filings, firm sites, press releases. Every value is logged with where it came from.</span></div>
                <div><b>Check</b><span>Each change is recorded with its old value, so anything can be traced or reverted.</span></div>
                <div><b>Review</b><span>A person, or a rule that re-reads the source, reviews it. Pending is shown as pending.</span></div>
              </div>
            </div>
            <div className="at-shotl">{mock('atlas-provenance', 'A firm profile where each field shows its source, who set it and its review status')}</div>
          </div>
        </section>

        {/* Suite */}
        <section id="suite" className="ln-sec" style={{ background: 'var(--bg2)' }}>
          <div className="ln-wrap at-split">
            <div className="at-shotl">{mock('atlas-suite', 'Atlas, Ascent and Command as one record')}</div>
            <div>
              <p className="ln-eyebrow">From first look to portfolio</p>
              <h2 className="ln-h2">Atlas, Ascent and Command. One record.</h2>
              <ul className="at-pts">
                <li><b>Atlas</b> to find and research: firms, funds, companies and people.</li>
                <li><b>Ascent</b> for diligence: the founder’s structured data room, with questions answered before you ask.</li>
                <li><b>Command</b> to run the fund: pipeline, portfolio and LP reports.</li>
              </ul>
              <p className="ln-small" style={{ marginTop: 22 }}>A fix made once reaches every product, and data created in Ascent can flow back after review.</p>
              <p style={{ margin: '26px 0 0', display: 'flex', gap: 22, flexWrap: 'wrap' }}>
                <Link className="ln-tlink" href="/nestlens/command">About Command</Link>
                <Link className="ln-tlink" href="/nestlens/capital">About Ascent</Link>
              </p>
            </div>
          </div>
        </section>

        {/* Plans */}
        <section id="plans" className="ln-sec" style={{ background: 'var(--bg2)' }}>
          <div className="ln-wrap" style={{ maxWidth: 900 }}>
            <p className="ln-eyebrow">What it costs</p>
            <h2 className="ln-h2">Ready to buy today.</h2>
            <p className="ln-lead" style={{ margin: '18px 0 0' }}>Atlas is billed yearly. Every record you unlock uses credits, and a higher plan makes each unlock cheaper.</p>
            <table className="at-price">
              <thead><tr><th>Plan</th><th>Per year</th><th>Seats</th><th>Price per unlock</th><th>Studio reports a month</th><th>Exported rows a month</th></tr></thead>
              <tbody>
                {intel.map(([k, p]) => (
                  <tr key={k}><td>{p.name.replace(/^Atlas\s*/, '')}{p.popular ? ' · popular' : ''}</td><td>{usd(p.priceUSD ?? 0)} <span style={{ color: 'var(--text3)', fontSize: 14 }}>({inr(p.priceINR ?? 0)})</span></td><td>{p.seats}</td><td>{unlockPrice(p)}</td><td>{num(p.studioReportsPerMonth)}</td><td>{num(p.exportsPerMonth)}</td></tr>
                ))}
              </tbody>
            </table>
            <p style={{ margin: '28px 0 0' }}><Link className="ln-tlink" href="/nestlens/pricing#atlas">Full pricing</Link></p>
          </div>
        </section>

        {/* Credits */}
        <section id="credits" className="ln-sec">
          <div className="ln-wrap" style={{ maxWidth: 900 }}>
            <p className="ln-eyebrow">Credits</p>
            <h2 className="ln-h2">You see the price before you spend.</h2>
            <table className="at-price">
              <thead><tr><th>Intelligence Studio</th><th>What you get</th><th>Credits</th></tr></thead>
              <tbody>
                <tr><td>Answer</td><td>The conclusion, the key numbers and one chart</td><td>25</td></tr>
                <tr><td>Brief</td><td>Summary, momentum, who is active and next steps</td><td>50</td></tr>
                <tr><td>Report</td><td>Stages, sectors, cities, largest rounds and method</td><td>100</td></tr>
                <tr><td>Custom</td><td>Built for your question by our team</td><td>from 500</td></tr>
                <tr><td>AI screen</td><td>A short read on a company’s fit and gaps</td><td>25</td></tr>
              </tbody>
            </table>
            <p style={{ margin: '28px 0 0' }}><Link className="ln-tlink" href="/nestlens/pricing#atlas">Plans and pricing</Link></p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="ln-sec" style={{ paddingTop: 0 }}>
          <div className="ln-wrap" style={{ maxWidth: 900 }}>
            <p className="ln-eyebrow">Questions</p>
            <h2 className="ln-h2" style={{ marginBottom: 32 }}>Good to know.</h2>
            <div className="at-faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        {/* CTA */}
        <section className="ln-sec ln-night" style={{ textAlign: 'center' }}>
          <div className="ln-wrap" style={{ maxWidth: 760 }}>
            <h2 className="ln-h2">A year of building. Now it goes to market.</h2>
            <p className="ln-lead" style={{ margin: '20px auto 32px' }}>Open Atlas and ask it the first question you would ask.</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a className="ln-btn light" href={ATLAS_URL} target="_blank" rel="noopener noreferrer">Open Atlas</a>
              <Link className="ln-btn lightline" href="/contact">Talk to us</Link>
            </div>
            <p className="ln-small" style={{ marginTop: 28 }}>Counts are recorded in Atlas and refresh from the live database. Screens shown are illustrations with sample data.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
