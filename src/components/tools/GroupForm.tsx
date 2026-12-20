'use client'
import { useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { GROUP_DEFAULT_TOOLS, GROUP_TYPES, type GroupType } from '@/lib/tools/configs'
import { getUtm } from './track'

const SIZES = ['3-10', '11-50', '51-200', '200+']

export default function GroupForm({ tools }: { tools: Array<{ id: string; title: string }> }) {
  const q = useSearchParams()
  const qTool = q.get('tool') ?? ''
  const qType: GroupType = q.get('type') === 'state' ? 'State body' : 'Other'
  const [type, setType] = useState<GroupType>(qType)
  const [picked, setPicked] = useState<string[]>(qTool && tools.some((t) => t.id === qTool) ? [qTool] : GROUP_DEFAULT_TOOLS[qType])
  const [f, setF] = useState({ groupName: '', creatorName: '', role: '', org: '', location: '', site: '', email: '', phone: '', expectedSize: '11-50', purpose: '' })
  const [notice, setNotice] = useState(false)
  const [contact, setContact] = useState(false)
  const [state, setState] = useState<'form' | 'sent'>('form')
  const [emailSent, setEmailSent] = useState(true)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const hp = useRef<HTMLInputElement>(null)
  const opened = useRef(Date.now())
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const personal = /@(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|aol|icloud|proton|protonmail|rediffmail)\./i.test(f.email)

  if (state === 'sent') {
    return (
      <div className="tl-card" style={{ maxWidth: 640, marginTop: 20 }}>
        <span className="tl-tag">Step 2 of 2</span>
        <h1 className="ln-h2" style={{ fontSize: 36 }}>Check your email</h1>
        <p>We sent a one-time link to <b>{f.email}</b>. Open it to activate your group. There is no password. The link works for 24 hours.</p>
        {!emailSent && <p className="tl-err">The email could not be sent right now. Please try again in a few minutes.</p>}
        {personal && <p className="tl-notice">This looks like a personal email address. Your group will be reviewed by the LabelNest team before respondents can start (usually within a working day).</p>}
        <h2 className="ln-h3" style={{ fontSize: 22, marginTop: 12 }}>After you confirm, you get two different links</h2>
        <div className="tl-notice"><b>1. Respondent link</b> (share this)<br /><span className="tl-code">labelnest.in/t/your-group-name-xxxxxx</span><p className="ln-small" style={{ margin: '6px 0 0' }}>The random ending stops anyone guessing other groups. This link can only start the test. It never shows results.</p></div>
        <div className="tl-notice"><b>2. Your dashboard link</b> (keep private)<br /><span className="tl-code">labelnest.in/d/ a long random token</span><p className="ln-small" style={{ margin: '6px 0 0' }}>Separate from the respondent link, sent only to your verified email. If you lose it, ask for a fresh one-time link and the old one stops working.</p></div>
      </div>
    )
  }

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  async function submit() {
    setErr(''); setBusy(true)
    try {
      const r = await fetch('/api/tools/groups', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...f, groupType: type, toolIds: picked, noticeAccepted: notice, contactConsent: contact, utm: getUtm(), hp: hp.current?.value ?? '', openedAt: opened.current }) })
      const j = (await r.json()) as { ok?: boolean; emailSent?: boolean; error?: string }
      if (j.ok) { setEmailSent(j.emailSent !== false); setState('sent') } else setErr(j.error ?? 'Please try again.')
    } catch { setErr('Please check your connection and try again.') } finally { setBusy(false) }
  }

  return (
    <div className="tl-split" style={{ marginTop: 14 }}>
      <div className="tl-card">
        <h1 className="ln-h2" style={{ fontSize: 'clamp(30px,4vw,44px)' }}>Create a group link</h1>
        <p className="ln-lead" style={{ fontSize: 17 }}>One link to many people. You see the combined picture, never anyone&rsquo;s individual answers.</p>
        <label className="f" htmlFor="g-name">Group name <small>(shown to respondents)</small></label>
        <input id="g-name" type="text" maxLength={80} placeholder="Bihar incubators" value={f.groupName} onChange={set('groupName')} />
        <label className="f" htmlFor="g-type">Group type</label>
        <select id="g-type" value={type} onChange={(e) => { const t = e.target.value as GroupType; setType(t); setPicked(GROUP_DEFAULT_TOOLS[t]) }}>{GROUP_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        <fieldset style={{ border: 0, padding: 0, margin: '14px 0 0' }}>
          <legend style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>Tools to send</legend>
          <div className="tl-grid" style={{ gap: 4 }}>
            {tools.map((t) => <label className="chk" key={t.id}><input type="checkbox" checked={picked.includes(t.id)} onChange={() => toggle(t.id)} /><span>{t.title}</span></label>)}
          </div>
          <p className="ln-small">The Investor Readiness Score runs on Ascent. Respondents are sent there and come back as part of your group.</p>
        </fieldset>
        <h2 className="ln-h3" style={{ fontSize: 22, margin: '26px 0 4px' }}>Who is creating this group</h2>
        <p className="ln-small">We need this so respondents know who is asking, and so we can send you your dashboard link. Your email is verified before the link works.</p>
        <label className="f" htmlFor="g-who">Your name</label><input id="g-who" type="text" autoComplete="name" value={f.creatorName} onChange={set('creatorName')} />
        <label className="f" htmlFor="g-role">Your role</label><input id="g-role" type="text" placeholder="e.g. Programme Director" value={f.role} onChange={set('role')} />
        <label className="f" htmlFor="g-org">Organisation</label><input id="g-org" type="text" autoComplete="organization" placeholder="e.g. State Startup Mission" value={f.org} onChange={set('org')} />
        <div className="tl-grid" style={{ gap: 14 }}>
          <div><label className="f" htmlFor="g-loc">State or city</label><input id="g-loc" type="text" value={f.location} onChange={set('location')} /></div>
          <div><label className="f" htmlFor="g-site">Organisation website</label><input id="g-site" type="text" placeholder="organisation.in" value={f.site} onChange={set('site')} /></div>
        </div>
        <label className="f" htmlFor="g-email">Work email <small>(a personal address such as Gmail goes to a short review)</small></label>
        <input id="g-email" type="email" autoComplete="email" placeholder="name@organisation.in" value={f.email} onChange={set('email')} />
        <label className="f" htmlFor="g-phone">Phone <small>(optional)</small></label><input id="g-phone" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} />
        <label className="f" htmlFor="g-size">How many people will you send it to?</label>
        <select id="g-size" value={f.expectedSize} onChange={set('expectedSize')}>{SIZES.map((s) => <option key={s}>{s}</option>)}</select>
        <label className="f" htmlFor="g-purpose">What is the group for? <small>(one line, shown to respondents)</small></label>
        <textarea id="g-purpose" rows={2} maxLength={300} value={f.purpose} onChange={set('purpose')} />
        <input ref={hp} className="hp" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" aria-hidden="true" name="kx_ref_7" defaultValue="" />
        <label className="chk"><input type="checkbox" checked={notice} onChange={(e) => setNotice(e.target.checked)} /><span>I have read the <a href="/tools/privacy">privacy notice</a>. I understand LabelNest stores my name, role, organisation and email to run this group and verify who I am.</span></label>
        <label className="chk"><input type="checkbox" checked={contact} onChange={(e) => setContact(e.target.checked)} /><span>Optional: LabelNest may contact me about Orbit, Command or Ascent. This is separate and not required.</span></label>
        {err && <p className="tl-err" role="alert">{err}</p>}
        <button className="ln-btn" style={{ marginTop: 10 }} disabled={busy || !notice || picked.length === 0 || !f.groupName || !f.creatorName || !f.org || !f.email} onClick={() => void submit()}>{busy ? 'Sending...' : 'Send my verification link'}</button>
      </div>
      <aside style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
        <div className="tl-card"><h3>What respondents will read</h3><p>{f.groupName || '[Group name]'} was created by {f.creatorName || '[Name]'}{f.org ? ` of ${f.org}` : ''}. They will see your total and area scores, never your answers. They see your name and organisation only if you tick a box.</p></div>
        <div className="tl-card"><h3>What you will see</h3><p>After 3 responses: the average score, the spread, a heatmap of area scores, the most common gaps, and the people who chose to share their name. Never anyone&rsquo;s raw answers.</p></div>
      </aside>
    </div>
  )
}
