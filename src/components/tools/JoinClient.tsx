'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { track } from './track'

interface Props { code: string; groupName: string; sender: { name: string; role: string; org: string }; purpose: string; tools: Array<{ id: string; title: string; hook: string; questions: number; href?: string }> }

/** Before starting, a respondent reads who is asking and what the sender will see. Naming is opt-in and unticked. */
export default function JoinClient({ code, groupName, sender, purpose, tools }: Props) {
  const [share, setShare] = useState(false)
  const [name, setName] = useState('')
  const [org, setOrg] = useState('')
  useEffect(() => { track('group_link_opened', { groupCode: code }) }, [code])
  const save = () => {
    try { sessionStorage.setItem(`ln_group_${code}`, JSON.stringify({ shareName: share && (name.trim() !== '' || org.trim() !== ''), respondentName: share ? name : '', respondentOrg: share ? org : '' })) } catch { /* ignore */ }
  }
  return (
    <div className="tl-card">
      <span className="tl-tag">You were invited</span>
      <h1 className="ln-h2" style={{ fontSize: 'clamp(28px,4vw,40px)' }}>{groupName}</h1>
      {purpose && <p className="ln-lead" style={{ fontSize: 17 }}>{purpose}</p>}
      <div className="tl-notice" style={{ background: '#E2F1EF', borderColor: '#12706A' }}>
        <b>Before you start.</b> This was sent by <b>{sender.name}{sender.role ? `, ${sender.role}` : ''}{sender.org ? `, ${sender.org}` : ''}</b>. They will see your total and area scores, never your answers. They see your name and organisation only if you tick the box below.
      </div>
      <label className="chk"><input type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} /><span>Show my name and organisation to the sender. <small>(Unticked by default. You can still take the test anonymously.)</small></span></label>
      {share ? (
        <div>
          <label className="f" htmlFor="j-name">Your name</label><input id="j-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          <label className="f" htmlFor="j-org">Your organisation</label><input id="j-org" type="text" autoComplete="organization" value={org} onChange={(e) => setOrg(e.target.value)} />
          <p className="ln-small">You will appear <b>by name and organisation</b> in the sender&rsquo;s list. Only this sender sees it.</p>
        </div>
      ) : <p className="ln-small">You will appear as <b>Anonymous</b> in the sender&rsquo;s list. You still count in the totals.</p>}
      <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
        {tools.map((t) => (
          <div className="tl-card" key={t.id} style={{ background: 'var(--bg)' }}>
            <h3>{t.title}</h3><p className="ln-small">{t.hook}</p>
            <p className="tl-meta">{t.questions} questions · 5 minutes</p>
            {t.href ? (
              <>
                <a href={t.href} className="ln-btn" style={{ alignSelf: 'flex-start' }} onClick={() => track('tool_started', { toolId: t.id, groupCode: code })}>Start on Ascent</a>
                <p className="ln-small">This test opens on Ascent. You choose there whether to share your name; the sender still sees only totals.</p>
              </>
            ) : (
              <Link href={`/tools/${t.id}/test?g=${encodeURIComponent(code)}`} className="ln-btn" style={{ alignSelf: 'flex-start' }} onClick={() => { save(); track('tool_started', { toolId: t.id, groupCode: code }) }}>Start the test</Link>
            )}
          </div>
        ))}
      </div>
      <p className="ln-small" style={{ marginTop: 14 }}>You see your own score first; your full report needs your email. The sender sees group totals only after at least 3 people have responded. <Link href="/tools/privacy" className="ln-tlink">Privacy note</Link></p>
    </div>
  )
}
