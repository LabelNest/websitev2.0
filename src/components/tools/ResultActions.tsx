'use client'
import Link from 'next/link'
import { useEffect } from 'react'
import { PRODUCT_URL } from '@/lib/tools/links'
import { track, withUtmClient } from './track'

interface Props { token: string; toolId: string; product: string; productKey: 'orbit' | 'command' | 'ascent'; high: boolean; weakest: string; cta: { primary: string; secondary: string }; inGroup: boolean; audienceName: string }

export default function ResultActions(p: Props) {
  useEffect(() => { track('result_viewed', { toolId: p.toolId }) }, [p.toolId])
  const trial = withUtmClient(PRODUCT_URL[p.productKey], p.toolId)
  const campaign = (p.weakest || 'result').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const trialWithArea = (() => { try { const u = new URL(trial); u.searchParams.set('utm_campaign', campaign); return u.toString() } catch { return trial } })()

  return (
    <>
      <div className="ln-night" style={{ padding: 22 }}>
        <p className="ln-eyebrow">Your next step</p>
        <h2 className="ln-h3">{p.high ? 'You are strong. Prove it against peers.' : p.weakest ? `Your weakest area is ${p.weakest}.` : 'Fix the gaps with real records.'}</h2>
        <p style={{ margin: '10px 0 16px' }}>{p.high ? `See how your score compares and keep it strong with ${p.product}.` : `${p.product} fixes this first. Try it free for 7 days with your own data.`}</p>
        <div style={{ display: 'grid', gap: 10 }}>
          <a className="ln-btn light" href={trialWithArea} onClick={() => track('cta_clicked', { toolId: p.toolId })}>{p.high ? `Benchmark with ${p.product}` : p.cta.primary}</a>
          <Link className="ln-btn lightline" href={withUtmClient('https://labelnest.in/contact', p.toolId).replace('https://labelnest.in', '')} onClick={() => track('cta_clicked', { toolId: p.toolId })}>{p.cta.secondary}</Link>
        </div>
      </div>
      <div className="tl-card">
        <h3>Share the tool</h3>
        <p className="ln-small">Shares the test, not your score.</p>
        <span className="tl-code">labelnest.in/tools/{p.toolId}</span>
        <Link href={`/tools/groups/new?tool=${p.toolId}`} className="ln-btn line" style={{ alignSelf: 'flex-start', marginTop: 6 }}>Send it to a group</Link>
      </div>
      <p className="ln-small">Your answers are private. <Link href="/tools/privacy" className="ln-tlink">Privacy note</Link></p>
    </>
  )
}
