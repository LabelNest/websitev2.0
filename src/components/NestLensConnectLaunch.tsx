import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import CopyLink from '@/components/CopyLink'
import ConnectDemo from '@/components/ConnectDemo'

// The NestLens connector announcement, rendered by /announcements/nestlens-connect-ai. Every claim is true to the connector (server/lib/mcp in the nestlens repo):
// 92 tools, read only, plan-aware, no contact details; the one costly action (an Atlas profile unlock) always asks first.

const CONNECT_URL = 'https://nestlens.labelnest.in/connect-ai'
const ENDPOINT = 'https://nestlens.labelnest.in/mcp'

const CSS = `
.cn-hero{padding:96px 0 0;overflow:hidden;position:relative}
.cn-hero::before{content:"";position:absolute;inset:-20% -10% auto auto;width:60%;height:120%;background:radial-gradient(closest-side,rgba(180,140,60,.22),transparent);pointer-events:none}
.cn-hero-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.25fr);gap:52px;align-items:center;position:relative}
.cn-hero h1{font-size:clamp(38px,4.8vw,64px)}
@media (max-width:980px){.cn-hero-grid{grid-template-columns:1fr}}
.cn-pills{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 30px}
.cn-pills span{font:600 12.5px var(--font-sans),sans-serif;letter-spacing:.04em;padding:7px 13px;border:1px solid rgba(233,228,216,.28);color:inherit}
.cn-band{background:var(--surface);border-top:1px solid var(--text);border-bottom:1px solid var(--border);padding:44px 0 46px;margin-top:70px}
.cn-count{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:30px 24px}
.cn-count .n{font-family:var(--font-serif),serif;font-size:clamp(34px,3.6vw,52px);line-height:1;color:var(--text)}
.cn-count .l{font-size:14px;color:var(--text3);margin-top:8px;line-height:1.45}
.cn-journey{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));border-top:1px solid var(--text);margin-top:34px}
.cn-journey>div{padding:26px 28px 30px 0;border-bottom:1px solid var(--border);position:relative}
.cn-journey .big{font-family:var(--font-serif),serif;font-size:62px;line-height:1;color:var(--text)}
.cn-journey .big small{font-size:16px;color:var(--pink);font-family:var(--font-sans),sans-serif;letter-spacing:.12em;margin-left:8px}
.cn-journey h3{font-family:var(--font-serif),serif;font-weight:400;font-size:24px;margin:12px 0 8px;color:var(--text)}
.cn-journey p{margin:0;font-size:15.5px;line-height:1.6;color:var(--text2)}
.cn-bar{height:6px;background:var(--border);margin-top:18px;position:relative;overflow:hidden}
.cn-bar i{position:absolute;inset:0 auto 0 0;background:var(--brass-line);transform-origin:left;animation:cn-grow 1.6s .2s cubic-bezier(.2,.8,.2,1) both}
@keyframes cn-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.cn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:18px;margin-top:34px}
.cn-card{border:1px solid var(--border);background:var(--surface);padding:24px 24px 26px;position:relative;transition:transform .25s,box-shadow .25s}
.cn-card:hover{transform:translateY(-3px);box-shadow:0 24px 44px -28px rgba(14,27,46,.4)}
.cn-card .top{display:flex;justify-content:space-between;align-items:baseline}
.cn-card h3{font-family:var(--font-serif),serif;font-weight:400;font-size:27px;margin:0;color:var(--text)}
.cn-card .num{font-family:var(--font-serif),serif;font-size:38px;color:var(--pink);line-height:1}
.cn-card .sub{font-size:13.5px;color:var(--text3);margin:4px 0 14px}
.cn-card ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}
.cn-card li{font-size:14.5px;line-height:1.5;color:var(--text2);padding-left:16px;position:relative}
.cn-card li::before{content:"“";position:absolute;left:0;top:-1px;color:var(--brass-line);font-size:18px}
.cn-pts{margin:26px 0 0;padding:0;list-style:none;display:grid;gap:14px}
.cn-pts li{padding-left:26px;position:relative;font-size:16.5px;line-height:1.6;color:var(--text2)}
.cn-pts li::before{content:"";position:absolute;left:0;top:.8em;width:13px;border-top:2px solid var(--brass-line)}
.cn-pts b{color:var(--text)}
.cn-two{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr);gap:56px;align-items:start}
@media (max-width:980px){.cn-two{grid-template-columns:1fr;gap:34px}}
.cn-trust{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:0;border-top:1px solid var(--text);margin-top:30px}
.cn-trust>div{padding:22px 24px 26px 0;border-bottom:1px solid var(--border)}
.cn-trust b{display:block;font-family:var(--font-serif),serif;font-weight:400;font-size:22px;color:var(--text);margin-bottom:6px}
.cn-trust span{font-size:15px;line-height:1.55;color:var(--text2)}
.cn-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px;margin-top:30px}
.cn-step{border:1px solid var(--border);padding:24px;background:var(--surface)}
.cn-step .no{font:600 12px var(--font-sans),sans-serif;letter-spacing:.14em;color:var(--pink)}
.cn-step h3{font-family:var(--font-serif),serif;font-weight:400;font-size:24px;margin:8px 0 8px;color:var(--text)}
.cn-step p{margin:0;font-size:15.5px;line-height:1.6;color:var(--text2)}
.cn-code{margin-top:22px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.cn-code code{font:500 14px ui-monospace,Menlo,monospace;padding:12px 16px;border:1px solid var(--border);background:var(--surface);color:var(--text);word-break:break-all}
.cn-faq details{border-top:1px solid var(--border);padding:18px 0}
.cn-faq details:last-child{border-bottom:1px solid var(--border)}
.cn-faq summary{cursor:pointer;font-family:var(--font-serif),serif;font-size:22px;color:var(--text);list-style:none}
.cn-faq summary::-webkit-details-marker{display:none}
.cn-faq summary::after{content:"+";float:right;color:var(--pink)}
.cn-faq details[open] summary::after{content:"–"}
.cn-faq p{margin:12px 0 0;max-width:46em;line-height:1.65}
/* animated demo */
.cd-win{background:#0E1B2E;border:1px solid rgba(233,228,216,.2);box-shadow:0 50px 90px -40px rgba(0,0,0,.75);color:#E9E4D8;font-family:var(--font-sans),system-ui,sans-serif;position:relative;min-height:380px;display:flex;flex-direction:column}
.cd-bar{display:flex;align-items:center;gap:14px;padding:12px 16px;border-bottom:1px solid rgba(233,228,216,.14);flex-wrap:wrap}
.cd-dots{display:flex;gap:6px}.cd-dots i{width:10px;height:10px;border-radius:50%;background:rgba(233,228,216,.25)}
.cd-tabs{display:flex;gap:4px;flex:1}
.cd-tabs button{font:600 12.5px var(--font-sans),sans-serif;color:rgba(233,228,216,.6);background:transparent;border:1px solid transparent;padding:6px 12px;cursor:pointer}
.cd-tabs button.on{color:#0E1B2E;background:#E9E4D8}
.cd-live{font-size:11.5px;letter-spacing:.06em;color:rgba(233,228,216,.7);display:flex;align-items:center;gap:7px}
.cd-live b{width:8px;height:8px;border-radius:50%;background:#5BD08A;box-shadow:0 0 0 0 rgba(91,208,138,.6);animation:cd-pulse 1.8s infinite}
@keyframes cd-pulse{70%{box-shadow:0 0 0 8px rgba(91,208,138,0)}100%{box-shadow:0 0 0 0 rgba(91,208,138,0)}}
.cd-body{padding:24px 24px 18px;flex:1;display:grid;gap:18px;align-content:start}
.cd-q{align-self:end;justify-self:end;max-width:86%;background:rgba(233,228,216,.1);padding:13px 16px;font-size:15.5px;line-height:1.5;min-height:48px}
.cd-q em{display:inline-block;width:2px;height:1.1em;background:#E9E4D8;margin-left:2px;vertical-align:-3px;animation:cd-blink 1s steps(2) infinite}
@keyframes cd-blink{50%{opacity:0}}
.cd-tools{display:flex;flex-wrap:wrap;gap:8px;min-height:30px}
.cd-tools span{font:500 12.5px ui-monospace,Menlo,monospace;padding:6px 11px;border:1px solid rgba(180,140,60,.55);color:#E6C675;opacity:0;transform:translateY(6px);transition:all .4s}
.cd-tools span.show{opacity:1;transform:none}
.cd-tools b{margin-right:7px;color:#5BD08A}
.cd-a{display:grid;gap:9px;align-content:start}
.cd-a p{margin:0;font-size:15px;line-height:1.55;opacity:0;transform:translateY(8px);transition:all .5s}
.cd-a p.show{opacity:1;transform:none}
.cd-a strong{display:inline-block;min-width:9.5em;color:#E6C675;font-weight:600;margin-right:8px}
.cd-foot{margin-top:6px;font-size:12px;letter-spacing:.06em;color:rgba(233,228,216,.55);opacity:0;transition:opacity .5s}
.cd-foot.show{opacity:1}
.cd-prog{height:3px;background:rgba(233,228,216,.1)}
.cd-prog span{display:block;height:100%;background:#E6C675;transform-origin:left;animation:cn-grow linear forwards}
@media (prefers-reduced-motion:reduce){.cd-live b,.cd-q em,.cd-prog span,.cn-bar i{animation:none}.cd-prog span{transform:none}}
`

const AREAS: { name: string; n: number; sub: string; asks: string[] }[] = [
  { name: 'Atlas', n: 35, sub: 'Private markets intelligence, deal sourcing and research', asks: ['Find seed funds in India and compare three side by side.', 'Which LPs invested in this fund, and how did it benchmark?', 'What would Intelligence Studio cost to answer this question?'] },
  { name: 'Command', n: 23, sub: 'Your fund’s operating desk', asks: ['Summarise my fund and tell me what needs attention.', 'How did the committee vote on our last deal?', 'What diligence is still open on our pipeline?'] },
  { name: 'Orbit', n: 16, sub: 'Incubators, accelerators and programmes', asks: ['Which startup milestones are overdue?', 'How much have we disbursed against budget?', 'Which compliance filings are late?'] },
  { name: 'Ascent', n: 7, sub: 'Startup readiness and your data room', asks: ['What will investors ask me, and what is missing?', 'Show my latest readiness audit.', 'Who has access to my data room?'] },
  { name: 'Exchange', n: 4, sub: 'AI training datasets', asks: ['Find speech datasets in Hindi.', 'How are my listings doing?'] },
  { name: 'Connect', n: 2, sub: 'Mentors and investor theses', asks: ['Who can mentor me on fundraising?', 'Which investors have open theses right now?'] },
  { name: 'Your account', n: 5, sub: 'Plan, usage and credits', asks: ['What can NestLens do for me?', 'How many Atlas credits do I have left?'] },
]

const FAQ: [string, string][] = [
  ['What is this?', 'A connector. You add NestLens to Claude, ChatGPT or Gemini once, sign in with your NestLens login, and from then on you can ask your assistant about your fund, programmes, startups and the Atlas market data in plain English.'],
  ['Can it change my data?', 'No. Every one of the 92 tools reads. The assistant cannot edit, delete or send anything. The one action with a cost is unlocking an Atlas profile: it tells you the price first and acts only after a clear yes.'],
  ['Will it show me things my plan does not include?', 'No. The assistant only sees the tools your plan includes, and only the records your account can already see in NestLens. Ask it “What can NestLens do for me?” to see what your plan covers and what a higher plan would add.'],
  ['Does it give out people’s contact details?', 'Never. People search returns names, firms, titles and locations, not emails or phone numbers. Bank details in Orbit finance are never shown either.'],
  ['What does NestLens keep?', 'That you connected an assistant, a hashed sign-in token, and a call log of which tool ran, when and whether it worked. We do not store your questions or the answers. Your assistant’s provider handles the conversation under its own terms.'],
  ['How do I remove it?', 'In NestLens, open Settings, then Security, then Connected assistants, and press Remove. It stops working at once. You can also remove it inside the assistant.'],
  ['Which assistants work?', 'We have tested Claude, ChatGPT and Gemini. All three work today. Google’s custom connected apps run in the Gemini web app only, in English, with Keep Activity on, and Google may change that. NestLens uses MCP, the open standard, so other assistants that support remote connectors may work too, but we have not tested them. Menus change often, so the setup page walks through the current steps.'],
]

export default function NestLensConnectLaunch() {
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <style>{CSS}</style>
      <Nav />
      <main className="ln-page">

        <section className="ln-night cn-hero">
          <div className="ln-wrap cn-hero-grid">
            <div style={{ paddingBottom: 70 }}>
              <p className="ln-eyebrow ln-rise">Announcement · 11 December 2026 · NestLens for AI assistants</p>
              <h1 className="ln-h1 ln-rise" style={{ ['--d' as string]: '.1s' }}>Ask your assistant. The answer comes from NestLens.</h1>
              <p className="ln-lead ln-rise" style={{ margin: '24px 0 26px', maxWidth: '30em', ['--d' as string]: '.2s' }}>Your fund, your programmes, your data room and the Atlas market data, inside the AI assistants you already use. Built on MCP, the open standard, and tested in Claude, ChatGPT and Gemini. 92 tools, read only, shaped by your plan.</p>
              <div className="cn-pills ln-rise" style={{ ['--d' as string]: '.25s' }}><span>Claude</span><span>ChatGPT</span><span>Gemini</span></div>
              <div className="ln-rise" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, ['--d' as string]: '.3s' }}>
                <a className="ln-btn light" href={CONNECT_URL} target="_blank" rel="noopener noreferrer">Connect your assistant</a>
                <a className="ln-btn lightline" href="#tools">See what it can do</a>
              </div>
            </div>
            <div className="ln-rise" style={{ ['--d' as string]: '.35s', marginBottom: -60, position: 'relative', zIndex: 2 }}><ConnectDemo /></div>
          </div>
        </section>

        <section className="cn-band">
          <div className="ln-wrap">
            <div className="cn-count">
              <div><div className="n">47 → 92</div><div className="l">tools, from the first release to today</div></div>
              <div><div className="n">3</div><div className="l">assistants tested: Claude, ChatGPT and Gemini</div></div>
              <div><div className="n">6</div><div className="l">NestLens products inside your assistant</div></div>
              <div><div className="n">0</div><div className="l">contact details shared, and nothing it can change</div></div>
              <div><div className="n">120+</div><div className="l">automated checks on every change</div></div>
            </div>
          </div>
        </section>

        <section className="ln-sec">
          <div className="ln-wrap">
            <p className="ln-eyebrow">How it grew</p>
            <h2 className="ln-h2" style={{ maxWidth: '18em' }}>We started with 47 tools. Then we tested them, hard.</h2>
            <p className="ln-lead" style={{ marginTop: 20, maxWidth: '40em' }}>We put each tool through real questions in Claude, ChatGPT and Gemini, on a copy of the live database with the same access rules switched on. What the questions showed us, we fixed or built.</p>
            <div className="cn-journey">
              <div><div className="big">47<small>FIRST RELEASE</small></div><div className="cn-bar"><i style={{ width: '51%' }} /></div><h3>The first release</h3><p>Command, Atlas, Orbit, Ascent, Connect and Exchange, sign-in with your NestLens login, and tools that follow your plan.</p></div>
              <div><div className="big">68<small>DEEPER ATLAS</small></div><div className="cn-bar"><i style={{ width: '74%' }} /></div><h3>Deal sourcing and research</h3><p>Deal Sourcing, Intelligence Studio, company financials, grants, co-investors, AUM history, saved lists and watchlists, and ready-made prompts.</p></div>
              <div><div className="big">92<small>TODAY</small></div><div className="cn-bar"><i style={{ width: '100%' }} /></div><h3>Every product, in depth</h3><p>Ascent room details, audits and investor questions. Orbit finance, compliance, mentoring and more. Command diligence, committee votes, term sheets and alerts.</p></div>
            </div>
          </div>
        </section>

        <section id="tools" className="ln-sec" style={{ background: 'var(--bg2)' }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow">What it covers</p>
            <h2 className="ln-h2" style={{ maxWidth: '16em' }}>Six products. One conversation.</h2>
            <div className="cn-grid">
              {AREAS.map((a) => (
                <section key={a.name} className="cn-card">
                  <div className="top"><h3>{a.name}</h3><span className="num">{a.n}</span></div>
                  <p className="sub">{a.sub}</p>
                  <ul>{a.asks.map((q) => <li key={q}>{q}</li>)}</ul>
                </section>
              ))}
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text3)', marginTop: 18 }}>Numbers show how many tools each area has. Examples only: what you see depends on your plan.</p>
          </div>
        </section>

        <section className="ln-sec">
          <div className="ln-wrap cn-two">
            <div style={{ position: 'sticky', top: 120 }}>
              <p className="ln-eyebrow">What testing changed</p>
              <h2 className="ln-h2">Built from real questions, not guesses.</h2>
              <p className="ln-lead" style={{ marginTop: 20 }}>Each of these came from something we saw while testing in the assistants.</p>
            </div>
            <ul className="cn-pts" style={{ marginTop: 0 }}>
              <li><b>Links to the record.</b> Any record an answer names comes with an “Open in NestLens” link, so you can go from chat to the full page in one click.</li>
              <li><b>More than one data room.</b> If you hold seats in several Ascent rooms, you can ask about each by name.</li>
              <li><b>Honest comparisons.</b> A ready-made compare prompt tells the assistant to mark undisclosed values as such, keep fund size and amount raised apart, and list the gaps.</li>
              <li><b>Defaults are labelled.</b> Where a value is a known default rather than a stated fact, the answer says so.</li>
              <li><b>Two scores, two names.</b> Readiness and data-room completeness are shown as different measures, so a chart never compares one with the other.</li>
              <li><b>Price before spend.</b> Unlocking an Atlas profile always shows the price first. The assistant cannot unlock on its own.</li>
              <li><b>Sign-in that works everywhere.</b> We fixed a sign-in issue that stopped Gemini from connecting.</li>
            </ul>
          </div>
        </section>

        <section className="ln-sec" style={{ background: 'var(--bg2)' }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow">Safe by design</p>
            <h2 className="ln-h2" style={{ maxWidth: '16em' }}>It reads. It never writes.</h2>
            <div className="cn-trust">
              <div><b>Read only</b><span>Every tool looks things up. Nothing can be edited, deleted or sent from the assistant.</span></div>
              <div><b>Your plan, your role</b><span>Tools follow your plan, and records follow your role. A programme manager sees their programmes. A fund owner sees the fund.</span></div>
              <div><b>No contact details</b><span>People appear by name, firm, title and place. Never an email or phone number. Bank details are never shown.</span></div>
              <div><b>Asks before it spends</b><span>The one costly action, unlocking an Atlas profile, shows the price and waits for a clear yes.</span></div>
              <div><b>Remove it any time</b><span>One click in Settings, Security, Connected assistants. It stops at once.</span></div>
              <div><b>No questions stored</b><span>We keep which tool ran and when. Not what you asked, and not the answers.</span></div>
            </div>
          </div>
        </section>

        <section id="connect" className="ln-sec">
          <div className="ln-wrap">
            <p className="ln-eyebrow">Connect in three minutes</p>
            <h2 className="ln-h2" style={{ maxWidth: '16em' }}>Add it once. Ask from then on.</h2>
            <div className="cn-steps">
              <div className="cn-step"><span className="no">01</span><h3>Add the connector</h3><p>In your assistant, add a custom connector named NestLens and paste the address below.</p></div>
              <div className="cn-step"><span className="no">02</span><h3>Sign in and allow</h3><p>NestLens opens. Sign in as you and press Allow access. No keys or tokens to copy.</p></div>
              <div className="cn-step"><span className="no">03</span><h3>Ask</h3><p>Start with “What can NestLens do for me?” and it lists what your plan covers.</p></div>
            </div>
            <div className="cn-code">
              <code>{ENDPOINT}</code>
              <CopyLink text={ENDPOINT} label="Copy address" copiedLabel="Address copied" />
              <a className="ln-btn" href={CONNECT_URL} target="_blank" rel="noopener noreferrer">Step-by-step for each assistant</a>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text3)', marginTop: 16, maxWidth: '46em' }}>Built on MCP, the open standard for connecting assistants to data. If your assistant supports remote connectors, you can try the same address. We have tested Claude, ChatGPT and Gemini. Assistants change their connector menus often, and some plans do not offer custom connectors, so the setup page keeps the current steps.</p>
          </div>
        </section>

        <section className="ln-sec" style={{ background: 'var(--bg2)' }}>
          <div className="ln-wrap cn-faq" style={{ maxWidth: 860 }}>
            <p className="ln-eyebrow">Questions</p>
            <h2 className="ln-h2" style={{ marginBottom: 26 }}>Before you connect.</h2>
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section className="ln-night ln-sec" style={{ textAlign: 'center' }}>
          <div className="ln-wrap">
            <h2 className="ln-h2" style={{ margin: '0 auto 18px', maxWidth: '16em' }}>Your data. Your assistant. One question away.</h2>
            <p className="ln-lead" style={{ margin: '0 auto 28px', maxWidth: '32em' }}>Connect NestLens to the assistant you already use.</p>
            <a className="ln-btn light" href={CONNECT_URL} target="_blank" rel="noopener noreferrer">Connect your assistant</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
