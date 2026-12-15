import { Metadata } from 'next'
import Link from 'next/link'
import { toolHref, toolsIndexHref } from '@/lib/founderTools'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pageMetadata, breadcrumbSchema } from '@/lib/seo'

export const revalidate = 3600

const PATH = '/briefings/playbooks/fundraising-support'
const UPDATED = '2026-12-14'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(PATH, {
    title: 'How LabelNest and NestLens support fundraising: warm introductions, investors, angels, grants and the data room',
    description: 'What LabelNest and NestLens do, and do not do, to support founders who are raising: warm introductions through Connect, investor theses, angel investors, grant finding with Avlokan, the Ascent data room and a venture partner for funds. They do not invest and do not broker deals.',
  })
}

type Item = { q: string; a: string }
type Step = { n: string; h: string; product: string; body: string[]; href?: string; link?: string }

const STEPS: Step[] = [
  { n: '1', h: 'Get investor-ready', product: 'Ascent', href: 'https://labelnest.in/nestlens/capital', link: 'Ascent, the data room',
    body: [
      'Ascent gives each company one structured data room with a readiness score. The score shows what an investor will look for and what is still missing, so gaps are fixed before the first meeting, not during it.',
      'Documents are read and organised, and sharing is controlled: email-gated and watermarked, so you know who opened what. Ascent has a 30-day free start.',
    ] },
  { n: '2', h: 'Find the right investors', product: 'NestLens and Atlas', href: 'https://labelnest.in/nestlens', link: 'NestLens intelligence',
    body: [
      'NestLens holds intelligence on venture funds, private equity, limited partners, managers and the deals they do. Founders use it to see which funds actually invest at their stage, sector and place, instead of mailing a long generic list.',
      'Atlas is the deeper view on the same data: the people, past deals and portfolios behind a fund.',
    ] },
  { n: '3', h: 'Look for money that is not equity', product: 'Avlokan', href: 'https://avlokan.labelnest.in', link: 'Avlokan, the grants and competitions directory',
    body: [
      'Avlokan lists grants, competitions, incubators, accelerators and venture studios, with a page for each and guides by sector, place and stage. Many programmes fund startups without taking equity, and some can run alongside a fundraise.',
      'Each entry points to the official page it came from. Always confirm details on the official page before you apply.',
    ] },
  { n: '4', h: 'Get introduced, with your consent', product: 'Connect', href: 'https://labelnest.in/nestlens/connect', link: 'Connect, the introductions layer',
    body: [
      'Connect is where funds publish an investment thesis and where founders can request mentors and audit partners from inside their data room. Contact details stay hidden until the founder agrees.',
      'This is the only investor network LabelNest runs: funds that have published a thesis on Connect. It is available to NestLens platform users. Connect is included with Ascent and Command.',
    ] },
  { n: '5', h: 'Share the data room safely', product: 'Ascent', body: [
      'When an investor asks for documents, you share the data room instead of attaching files to email. Access is gated and watermarked, and you see activity, so follow-up is informed.',
    ] },
  { n: '6', h: 'Meet people in the room', product: 'Samaroh', href: 'https://samaroh.labelnest.in', link: 'Samaroh, events',
    body: [
      'Demo days and pitch events run on Samaroh: registrations, schedules and follow-up in one place, so a pitch day produces a list of real conversations.',
    ] },
]

const FAQ: Item[] = [
  { q: 'Does LabelNest or NestLens invest in startups?', a: 'No. LabelNest and NestLens do not invest in companies and do not fund founders. They are a data and software platform that helps founders prepare, find the right investors and funding programmes, and get introduced.' },
  { q: 'Is LabelNest a broker or a placement agent?', a: 'No. LabelNest does not broker deals, arrange or sell securities, or act as an agent for a company or an investor. It supports its own platform users with tools, data and introductions. Because it does not broker a raise, it does not take a commission or success fee on funds raised.' },
  { q: 'How do warm introductions work?', a: 'Introductions run through NestLens Connect. Funds publish a thesis. A founder who uses the platform can see which theses fit and ask for a mentor, an audit partner or an introduction from inside their data room. Contact details stay hidden until the founder agrees, so nothing is shared without consent.' },
  { q: 'Who can get an introduction?', a: 'Introductions are for users of the NestLens platform. If you do not use the platform, start with a free look at Avlokan or a 30-day Ascent data room, and the introductions layer is there once you are on the platform.' },
  { q: 'What is the internal investor network?', a: 'It is the funds that have published an investment thesis on Connect. It is not a private list of contacts, and nobody is added without the fund taking part.' },
  { q: 'Does my contact information get shared with investors?', a: 'Not by default. In Connect, contact details stay hidden until the founder agrees to share them.' },
  { q: 'Can I pay to be introduced to a specific investor?', a: 'No. Introductions are not sold. Access comes through using the platform and a fit between your data room and a fund\'s published thesis.' },
  { q: 'Does LabelNest promise that I will raise money?', a: 'No. Nobody can promise that. LabelNest helps you be ready, find investors who fit and get introduced; the decision to invest is always the investor\'s.' },
  { q: 'How does LabelNest help me find angel investors?', a: 'Angels appear on the platform only if they choose to join. Their profiles are anonymous, and introductions go through LabelNest after the angel opts in. LabelNest is also a technology and ecosystem partner to angel communities, for example for data rooms, events and programme management.' },
  { q: 'How does LabelNest help me find grants?', a: 'Through Avlokan, the grants and competitions directory, with guides by sector, place and stage and a page for each programme that points to the official source. Signed-in members see the stage, amount, deadline and how to apply.' },
  { q: 'What is the Ascent data room?', a: 'A structured data room for a company with a readiness score, document reading, email-gated and watermarked sharing and, for programme admins, deal flow. It has a 30-day free start.' },
  { q: 'What is a readiness score?', a: 'A measure of how complete and investor-ready a company\'s data room is, with the specific gaps listed so they can be closed before the first meeting.' },
  { q: 'Do you help with fund managers as well as startups?', a: 'Yes. LabelNest\'s founder also works with fund managers as a venture partner, and NestLens gives funds a place to publish a thesis, see matched founders and manage deal flow. Funds are served alongside founders, not instead of them.' },
  { q: 'What is a venture partner in this context?', a: 'A venture partner works with a fund alongside its full-time team, typically on sourcing, access to founders and market knowledge, without being a general partner. LabelNest\'s founder takes on this role with fund managers.' },
  { q: 'Where does LabelNest\'s investor data come from?', a: 'From public sources such as regulatory filings, fund and company websites and news, recorded with the source and the date of each change. Data is checked in a second step before it counts as reviewed.' },
  { q: 'Is the platform only for Indian startups?', a: 'No. LabelNest has deep coverage in India and works with funds, limited partners and startups across emerging and global markets. Avlokan is strongest on Indian programmes today.' },
  { q: 'Can incubators and programmes use this?', a: 'Yes. Incubators and programme managers use Orbit to run programmes, startups and mentoring, and Ascent to give each startup a data room and see deal flow.' },
  { q: 'What does it cost?', a: 'Browsing Avlokan is free, and Ascent has a 30-day free start. See the NestLens pricing page for current plans.' },
  { q: 'Who is behind LabelNest?', a: 'LabelNest India Private Limited. Its founder, Ankit Suman, has nine years in private markets data at Preqin, BlackRock and Microsoft.' },
  { q: 'How do I start?', a: 'Open Avlokan to look for grants and programmes, start a free Ascent data room to see your readiness score, and use NestLens to find the funds that fit. Introductions through Connect are available once you are on the platform.' },
]

const H2 = { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 24, fontWeight: 800, color: 'var(--text)', margin: '40px 0 10px', letterSpacing: '-.02em' } as const
const P = { fontSize: 16, color: 'var(--text2)', lineHeight: 1.75, margin: '0 0 12px' } as const

export default function FundraisingSupport() {
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: 'How LabelNest and NestLens support fundraising', url: `https://labelnest.in${PATH}`, dateModified: UPDATED, author: { '@type': 'Organization', name: 'LabelNest' }, publisher: { '@type': 'Organization', name: 'LabelNest India Private Limited', url: 'https://labelnest.in' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ]
  return (
    <>
      {ld.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Briefings', path: '/briefings' }, { name: 'Playbooks', path: '/briefings/playbooks' }, { name: 'Fundraising support', path: PATH }])) }} />
      <Nav />
      <main style={{ paddingTop: 64 }}>
        <article style={{ maxWidth: 780, margin: '0 auto', padding: '56px 24px 72px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 12 }}>
            <Link href="/briefings" style={{ color: 'inherit' }}>Briefings</Link> · <Link href="/briefings/playbooks" style={{ color: 'inherit' }}>Playbooks</Link> · Fundraising
          </div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(30px,4.6vw,46px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.06, color: 'var(--text)', marginBottom: 14 }}>
            How LabelNest and NestLens support fundraising
          </h1>
          <p style={{ ...P, fontSize: 18 }}>
            Warm introductions, an investor network, angel investors, grant finding and a data room, in one place. LabelNest and NestLens never invest and never broker a deal. They support the founders and funds who use the platform. Last updated 14 December 2026.
          </p>

          <h2 style={H2}>The short answer</h2>
          <ul style={{ ...P, paddingLeft: 22 }}>
            <li><b>They do not fund.</b> LabelNest and NestLens do not invest in startups or lend to them.</li>
            <li><b>They do not broker.</b> No placement, no securities sold, no commission or success fee on a raise.</li>
            <li><b>They support platform users.</b> A data room and readiness score (Ascent), investor intelligence (NestLens and Atlas), grants and competitions (Avlokan), consent-first introductions to funds that published a thesis (Connect), and events (Samaroh).</li>
            <li><b>Introductions are for NestLens platform users</b> and need the founder&apos;s consent before any contact detail is shared.</li>
          </ul>

          <h2 style={H2}>The fundraising journey, step by step</h2>
          {STEPS.map(s => (
            <section key={s.n} style={{ background: 'var(--surface)', border: '1px solid rgba(14,27,46,.08)', borderRadius: 14, padding: '16px 18px', marginBottom: 12 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 4 }}>Step {s.n} · {s.product}</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', margin: '0 0 6px' }}>{s.h}</h3>
              {s.body.map((b, i) => <p key={i} style={{ ...P, margin: '0 0 8px' }}>{b}</p>)}
              {s.href && <a href={s.href} style={{ fontSize: 14, fontWeight: 600, color: '#0F766E' }}>{s.link} ↗</a>}
            </section>
          ))}

          <h2 style={H2}>Warm introductions and the investor network</h2>
          <p style={P}>A warm introduction works because the investor already has a reason to read it. Connect is built around that. Funds publish what they invest in. A founder on the platform sees which theses fit the company and can request a mentor, an audit partner or an introduction from inside their data room.</p>
          <p style={P}>Consent comes first. Contact details stay hidden until the founder agrees. The network is the set of funds that have published a thesis on Connect; nobody is listed without taking part. Introductions are available to NestLens platform users and are not sold.</p>

          <h2 style={H2}>Angel investors</h2>
          <p style={P}>Angel investors appear on the platform only if they choose to join. Their profiles are anonymous, and introductions go through LabelNest once the angel opts in. LabelNest and NestLens also act as a technology and ecosystem partner to angel communities, supplying data rooms, programme management and events, while the communities make their own investment decisions.</p>

          <h2 style={H2}>A venture partner for funds</h2>
          <p style={P}>Funds are served as well as founders. LabelNest&apos;s founder also works with fund managers as a venture partner, alongside NestLens tools that let a fund publish a thesis, see matched founders and manage deal flow. A venture partner supports a fund with sourcing, founder access and market knowledge without being a general partner.</p>

          <h2 style={H2}>Grants and non-dilutive funding</h2>
          <p style={P}>Avlokan by NestLens is the first look at grants, competitions, incubators, accelerators and venture studios. Each entry has its own page and points to the official source. See <a href="https://labelnest.in/briefings/avlokan" style={{ color: '#0F766E', fontWeight: 600 }}>the Avlokan briefing</a> for how it works.</p>

          <h2 style={H2}>What LabelNest does not do</h2>
          <ul style={{ ...P, paddingLeft: 22 }}>
            <li>It does not invest in companies or lend money.</li>
            <li>It does not broker a deal, sell securities or act as an agent for either side.</li>
            <li>It does not take a commission or success fee on funds raised.</li>
            <li>It does not guarantee that anyone will raise, or that an investor will reply.</li>
            <li>It does not share a founder&apos;s contact details without consent.</li>
          </ul>

          <h2 style={H2}>Questions people ask</h2>
          {FAQ.map(f => (
            <div key={f.q} style={{ marginBottom: 14 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', margin: '0 0 4px' }}>{f.q}</h3>
              <p style={{ ...P, margin: 0 }}>{f.a}</p>
            </div>
          ))}

          <h2 style={H2}>Related</h2>
          <ul style={{ ...P, paddingLeft: 22 }}>
            <li><a href={toolsIndexHref('fundraising-support')} style={{ color: '#0F766E', fontWeight: 600 }}>Free founder tools</a>: <a href={toolHref('score', 'fundraising-support')} style={{ color: '#0F766E' }}>investor readiness score</a>, <a href={toolHref('deck', 'fundraising-support')} style={{ color: '#0F766E' }}>pitch deck analyzer</a>, <a href={toolHref('fit', 'fundraising-support')} style={{ color: '#0F766E' }}>founder market fit</a>, <a href={toolHref('pmf', 'fundraising-support')} style={{ color: '#0F766E' }}>product market fit</a></li>
            <li><Link href="/briefings/avlokan" style={{ color: '#0F766E', fontWeight: 600 }}>Avlokan by NestLens</Link></li>
            <li><Link href="/briefings/playbooks" style={{ color: '#0F766E', fontWeight: 600 }}>Prompt playbooks</Link></li>
            <li><Link href="/nestlens/capital" style={{ color: '#0F766E', fontWeight: 600 }}>Ascent</Link> · <Link href="/nestlens/connect" style={{ color: '#0F766E', fontWeight: 600 }}>Connect</Link></li>
          </ul>
          <p style={{ ...P, fontSize: 13, marginTop: 24 }}>Information only, not investment, legal or tax advice. LabelNest India Private Limited.</p>
        </article>
      </main>
      <Footer />
    </>
  )
}
