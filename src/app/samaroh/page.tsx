import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SamarohScene from '@/components/SamarohScene'
import SamarohVideo from '@/components/SamarohVideo'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'

export const revalidate = 300

const SITE = 'https://samaroh.labelnest.in'
const LINKEDIN = 'https://www.linkedin.com/company/samaroh-events/'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/samaroh', {
    title: 'Samaroh — event management software for meetups, conferences and communities',
    description: 'Samaroh is event software from LabelNest: registration, ticketing, QR check-in, name badges, live quiz, photo wall, certificates and analytics in one place. Free to start. Made in Bengaluru.',
  })
}

const STAGES = [
  { k: 'Before', h: 'Open the doors', items: ['An event page and share card you can send in a minute', 'Registration forms that ask only what you need', 'Ticket types: free, paid, student, speaker', 'Promo codes for partners, communities and early sign-ups', 'Pay later, so a reserved seat does not wait on a payment', 'A waiting list, so a full event is not lost interest'] },
  { k: 'On the day', h: 'Run the room', items: ['Door scan: guests show a ticket, you scan, they are in', 'Name badges, printed or ready on the spot', 'A live count of who is in the room', 'A live quiz that wakes the room up after lunch', 'A photo wall that puts every guest into the story'] },
  { k: 'After', h: 'Close the loop', items: ['Feedback forms while the room is still fresh', 'Certificates for attendees, speakers and volunteers', 'Analytics: who registered, who came, which tickets sold', 'A full export of your data, because it is yours'] },
]

const FEATURES = [
  ['Event registration', 'Forms that collect what you need and nothing more, with an event page and a share card to send around.'],
  ['Event ticketing', 'Free, paid, student and speaker tickets, with promo codes and pay later.'],
  ['Waiting list', 'When a seat opens up, the next person is ready.'],
  ['QR code check-in', 'Scan a ticket at the door from a phone. No queue at the desk.'],
  ['Name badges', 'A badge for every guest, ready when they arrive.'],
  ['Live quiz', 'Questions on the big screen, answers on every phone, a leaderboard that moves.'],
  ['Photo wall', 'Guests add photos as the event happens, and the wall fills up.'],
  ['Feedback', 'Short forms sent while people still remember the room.'],
  ['Certificates', 'For attendees, speakers and volunteers, without a spreadsheet and a mail merge.'],
  ['Event analytics', 'Registrations, attendance and ticket sales in one view.'],
  ['Full data export', 'Everything you collected, in a file, whenever you want it.'],
  ['Free to start', 'Events of 10 seats or fewer cost nothing, and every workspace gets free seats each year.'],
]

const EDITIONS = [
  { n: 'Samaroh Events', f: 'Independent organisers and communities', t: 'Event creation, registration and ticketing, attendee management, speakers and sponsors, check-in and reporting.' },
  { n: 'Samaroh Ecosystem', f: 'Incubators, accelerators and communities', t: 'Everything in Events, plus startup pages, mentor profiles, partner directories, cohorts and applications, and programme analytics.' },
  { n: 'Samaroh Enterprise', f: 'Large institutions and ecosystem operators', t: 'Set up with our team around how your organisation works. Write to us and we will plan it with you.' },
]

const FOR = ['Community meetups', 'Founder nights', 'Workshops', 'Conferences', 'Design weeks', 'Hackathons and demo days', 'Incubator and accelerator programmes', 'Alumni and member communities']

const FAQ = [
  ['What is Samaroh?', 'Samaroh is event management software from LabelNest. It covers registration, ticketing, check-in, name badges, live engagement, certificates and analytics for meetups, workshops, conferences and community programmes.'],
  ['What does Samaroh mean?', 'Samaroh (समारोह) is a Sanskrit and Hindi word for a ceremony or gathering, a coming together of people. The page carries a line from the Rigveda: "Come together. Connect together."'],
  ['Is Samaroh free?', 'Starting is free. Events of 10 seats or fewer cost nothing, and every workspace gets free seats each year. Current details are on the Samaroh pricing page.'],
  ['Who is Samaroh for?', 'Anyone who brings people into one room: community organisers, startup programmes, incubators, colleges, associations and teams that run events week after week.'],
  ['How does QR code check-in work?', 'Each guest gets a ticket with a QR code. At the door, you scan it from a phone, the guest is marked as checked in, and the live count updates.'],
  ['Can I print name badges and send certificates?', 'Yes. Badges are ready for every registered guest, and certificates can be sent to attendees, speakers and volunteers after the event.'],
  ['Who is behind Samaroh?', 'Samaroh is an initiative of LabelNest India Private Limited, Bengaluru. It is a separate product from NestLens.'],
  ['Can I see it before I sign up?', 'Yes. You can look at a live programme on the Samaroh site, or open a free workspace and set up an event of your own.'],
]

const CSS = `
.sm-hero{padding:clamp(56px,8vw,100px) 0 clamp(48px,6vw,80px)}
.sm-hero-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr));gap:clamp(32px,5vw,64px);align-items:center}
.sm-logo{height:56px;width:auto;display:block;margin:0 0 28px}
.sm-sanskrit{font-family:var(--font-serif),serif;font-size:clamp(20px,2.2vw,28px);color:#ffb86b;margin:0 0 6px}
.sm-sub{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#ffffff99;margin:0 0 26px}
.sm-hero .ln-h1{font-size:clamp(34px,4.1vw,56px);line-height:1.08}
.sm-grad{background:linear-gradient(90deg,#ff8a1f,#f0386b);-webkit-background-clip:text;background-clip:text;color:transparent}
.sm-cta{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}
.sm-btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 26px;border-radius:12px;background:linear-gradient(90deg,#ff8a1f,#f0386b);color:#fff;font:700 15px var(--font-sans),sans-serif;text-decoration:none}
.sm-btn:hover{filter:brightness(1.07)}
.sm-btn.o{background:transparent;border:1px solid #ffffff55}
.sm-facts{display:flex;flex-wrap:wrap;gap:10px 22px;margin:28px 0 0;padding:0;list-style:none;font-size:14px;color:#ffffffb3}
.sm-facts li:before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:#ff8a1f;margin-right:9px}
.sm-stages{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px;margin-top:40px}
.sm-stage{border:1px solid var(--border);border-top:3px solid #ff8a1f;background:var(--surface);padding:26px 26px 22px;border-radius:4px}
.sm-stage:nth-child(2){border-top-color:#f0386b}.sm-stage:nth-child(3){border-top-color:#7c4dff}
.sm-stage .k{font:700 12px var(--font-sans),sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--text3)}
.sm-stage ul{margin:16px 0 0;padding:0;list-style:none}
.sm-stage li{padding:9px 0;border-top:1px solid var(--border);font-size:15.5px;color:var(--text2)}
.sm-feat{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:0;margin-top:40px;border-top:1px solid var(--text)}
.sm-feat>div{padding:22px 24px 24px 0;border-bottom:1px solid var(--border)}
.sm-feat h3{font-family:var(--font-serif),serif;font-weight:400;font-size:23px;line-height:1.2;color:var(--text);margin:0 0 6px}
.sm-feat p{margin:0;font-size:15px}
.sm-vids{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),380px));gap:28px;justify-content:center;margin-top:40px}
.sm-vid{background:#0b1020;border-radius:18px;overflow:hidden;box-shadow:0 24px 60px -28px rgba(11,16,32,.6)}
.sm-vid video{display:block;width:100%;aspect-ratio:4/5;background:#0b1020;object-fit:cover}
.sm-vid p{margin:0;padding:14px 18px 16px;font-size:14px;color:#ffffffcc}
.sm-vid b{display:block;color:#fff;font-size:16px;margin-bottom:2px}
.sm-ed{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px;margin-top:40px}
.sm-ed>div{border:1px solid var(--border);background:var(--surface);padding:28px;border-radius:4px}
.sm-ed h3{margin:0 0 4px}
.sm-ed .f{font-size:14px;font-weight:600;color:var(--pink);margin:0 0 12px}
.sm-ed p{margin:0;font-size:15.5px}
.sm-for{display:flex;flex-wrap:wrap;gap:10px;margin-top:32px}
.sm-for span{border:1px solid var(--bord2);border-radius:999px;padding:9px 18px;font-size:15px;color:var(--text)}
.sm-name{display:grid;grid-template-columns:auto 1fr;gap:clamp(24px,4vw,56px);align-items:center}
.sm-name .dev{font-family:var(--font-serif),serif;font-size:clamp(64px,8vw,104px);line-height:1.6;padding:.18em .1em .1em 0;overflow:visible;background:linear-gradient(90deg,#ff8a1f,#f0386b);-webkit-background-clip:text;background-clip:text;color:transparent}
@media (max-width:640px){.sm-name{grid-template-columns:1fr}}
.sm-faq details{border-top:1px solid var(--border);padding:18px 0}
.sm-faq details:last-child{border-bottom:1px solid var(--border)}
.sm-faq summary{cursor:pointer;font-family:var(--font-serif),serif;font-size:22px;color:var(--text);list-style:none}
.sm-faq summary::-webkit-details-marker{display:none}
.sm-faq summary:after{content:'+';float:right;color:var(--text3)}
.sm-faq details[open] summary:after{content:'–'}
.sm-faq p{margin:12px 0 0;max-width:46em}
`

export default function SamarohPage() {
  const crumbs = breadcrumbSchema([{ name: 'Samaroh', path: '/samaroh' }])
  const app = {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Samaroh', applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web', url: SITE,
    description: 'Event management software for meetups, workshops, conferences and community programmes: registration, ticketing, QR check-in, name badges, live quiz, photo wall, certificates and analytics.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', description: 'Free to start' },
    publisher: { '@type': 'Organization', name: 'LabelNest India Private Limited', url: 'https://labelnest.in' },
    sameAs: [LINKEDIN],
  }
  const faq = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <style>{CSS}</style>
      <Nav />
      <main className="ln-page">

        <section className="ln-night sm-hero" style={{ background: 'linear-gradient(160deg,#0b1020 0%,#1b1840 60%,#2b1240 100%)' }}>
          <div className="ln-wrap sm-hero-grid">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="sm-logo" src="/logos/samaroh-white.png" alt="Samaroh" width={171} height={56} />
              <p className="sm-sanskrit">सङ्गच्छध्वं संवदध्वम्</p>
              <p className="sm-sub">Come together. Connect together.</p>
              <h1 className="ln-h1">Event management software for the people who <span className="sm-grad">run the room</span>.</h1>
              <p className="ln-lead" style={{ marginTop: 22, maxWidth: '31em' }}>Registration, ticketing, QR check-in, name badges, a live quiz, a photo wall, certificates and analytics, in one place. For meetups, workshops, conferences and community programmes. A LabelNest initiative.</p>
              <div className="sm-cta">
                <a className="sm-btn" href={SITE} target="_blank" rel="noopener noreferrer">Open Samaroh, free</a>
                <a className="sm-btn o" href="#see-it">See it in action</a>
              </div>
              <ul className="sm-facts"><li>Free to start</li><li>Set up in an afternoon</li><li>Made in Bengaluru</li></ul>
            </div>
            <SamarohScene />
          </div>
        </section>

        <section className="ln-sec">
          <div className="ln-wrap">
            <p className="ln-eyebrow">One event, three stages</p>
            <h2 className="ln-h2" style={{ maxWidth: '20em' }}>From the first sign-up to the last follow-up.</h2>
            <div className="sm-stages">
              {STAGES.map((s) => (
                <div key={s.k} className="sm-stage">
                  <span className="k">{s.k}</span>
                  <h3 className="ln-h3" style={{ marginTop: 6 }}>{s.h}</h3>
                  <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="see-it" className="ln-sec ln-night" style={{ background: '#0b1020' }}>
          <div className="ln-wrap">
            <p className="ln-eyebrow" style={{ color: '#ffb86b' }}>See it in action</p>
            <h2 className="ln-h2" style={{ maxWidth: '15em' }}>An event day, in two short films.</h2>
            <p className="ln-lead" style={{ marginTop: 16, maxWidth: '36em' }}>Short films with a sample event and made-up guests. No sound needed: the captions tell the story.</p>
            <div className="sm-vids">
              <div className="sm-vid">
                <SamarohVideo src="/videos/samaroh/ticket-to-check-in.mp4" poster="/videos/samaroh/ticket-to-check-in.jpg" label="Samaroh: from a ticket to checked in at the door" />
                <p><b>Ticket to check-in</b>From a paper list to a QR ticket, a door scan and a badge, with a live count of the room.</p>
              </div>
              <div className="sm-vid">
                <SamarohVideo src="/videos/samaroh/the-room-switched-on.mp4" poster="/videos/samaroh/the-room-switched-on.jpg" label="Samaroh: a live quiz and a photo wall wake the room up" />
                <p><b>The room, switched on</b>A live quiz brings back the post-lunch room, and a photo wall puts every guest into the story.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="ln-sec">
          <div className="ln-wrap">
            <p className="ln-eyebrow">What is in it</p>
            <h2 className="ln-h2" style={{ maxWidth: '15em' }}>Everything an organiser keeps in six different tools.</h2>
            <div className="sm-feat">
              {FEATURES.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}
            </div>
          </div>
        </section>

        <section className="ln-sec ln-rule">
          <div className="ln-wrap">
            <p className="ln-eyebrow">Which Samaroh is yours</p>
            <h2 className="ln-h2" style={{ maxWidth: '15em' }}>One foundation, built for how you organise.</h2>
            <div className="sm-ed">
              {EDITIONS.map((e) => (
                <div key={e.n}><h3 className="ln-h3">{e.n}</h3><p className="f">{e.f}</p><p>{e.t}</p></div>
              ))}
            </div>
            <p className="ln-small" style={{ marginTop: 20 }}>Start with Events. Your data stays with you as you move up. Free to start: events of 10 seats or fewer cost nothing, and every workspace gets free seats each year.</p>
          </div>
        </section>

        <section className="ln-sec ln-rule">
          <div className="ln-wrap">
            <p className="ln-eyebrow">Who it is for</p>
            <h2 className="ln-h2" style={{ maxWidth: '16em' }}>Anyone who brings a community into one room.</h2>
            <div className="sm-for">{FOR.map((f) => <span key={f}>{f}</span>)}</div>
          </div>
        </section>

        <section className="ln-sec ln-rule">
          <div className="ln-wrap sm-name">
            <div className="dev" lang="sa">समारोह</div>
            <div>
              <p className="ln-eyebrow">The name</p>
              <h2 className="ln-h3" style={{ marginBottom: 12 }}>Samaroh means a gathering.</h2>
              <p style={{ margin: 0, maxWidth: '36em' }}>It is the word for a ceremony, an occasion, people arriving together. The line on our page comes from the Rigveda: <i lang="sa">सङ्गच्छध्वं संवदध्वम्</i>. Come together. Connect together.</p>
            </div>
          </div>
        </section>

        <section className="ln-sec ln-rule">
          <div className="ln-wrap">
            <p className="ln-eyebrow">Questions</p>
            <h2 className="ln-h2" style={{ maxWidth: '14em' }}>Event software, answered.</h2>
            <div className="sm-faq" style={{ marginTop: 32 }}>
              {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>

        <section className="ln-sec ln-night" style={{ background: 'linear-gradient(160deg,#0b1020 0%,#1b1840 60%,#2b1240 100%)' }}>
          <div className="ln-wrap" style={{ textAlign: 'center' }}>
            <h2 className="ln-h2" style={{ maxWidth: '15em', margin: '0 auto' }}>Running an event soon? Open a workspace.</h2>
            <p className="ln-lead" style={{ margin: '18px auto 0', maxWidth: '32em' }}>Free to start. Set up your first event in an afternoon.</p>
            <div className="sm-cta" style={{ justifyContent: 'center' }}>
              <a className="sm-btn" href={SITE} target="_blank" rel="noopener noreferrer">Open Samaroh, free</a>
              <Link className="sm-btn o" href="/contact">Talk to us about Enterprise</Link>
            </div>
            <p className="ln-small" style={{ marginTop: 24, color: '#ffffff99' }}>Follow Samaroh on <a className="ln-tlink" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>. Samaroh is an initiative of LabelNest.</p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
