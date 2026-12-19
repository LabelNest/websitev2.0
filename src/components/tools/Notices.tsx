import { EDGE, SHIFT } from '@/lib/tools/configs'
import type { AudienceId } from '@/lib/tools/types'
import WaitlistForm from './WaitlistForm'

export function Edge({ audience }: { audience: AudienceId }) {
  const e = EDGE[audience]
  return <div className="tl-edge"><b>{e.head}</b>{e.body}</div>
}

export function Shift() {
  return <div className="tl-shift"><p className="ln-eyebrow" style={{ margin: 0 }}>Where this is going</p><h3>{SHIFT.head}</h3><p>{SHIFT.body}</p></div>
}

/** Shown on every tool that touches incubator assessments. Not an official assessment, and the Orbit v2.0 waitlist. */
export function AssessmentNotice({ source }: { source: string }) {
  return (
    <div className="tl-notice">
      <span className="tl-tag ex">Assessments</span>
      <h3 className="ln-h3" style={{ fontSize: 22, margin: '10px 0 8px' }}>Built with government assessments in mind</h3>
      <p style={{ margin: '0 0 8px' }}>India&rsquo;s incubator assessments, including the Atal Innovation Mission framework (23 indicators across inputs, processes and outputs) and the national framework announced in 2026, ask centres for outcomes from records. Our questions cover the records side of that.</p>
      <p className="ln-small" style={{ margin: '0 0 6px' }}><b>Not an official AIM or NITI Aayog assessment.</b> LabelNest is not affiliated with AIM, NITI Aayog, DST, DBT or DPIIT, and this tool does not predict an official score.</p>
      <p className="ln-small" style={{ margin: '0 0 12px' }}>Inputs such as grants, infrastructure and governance are not covered by Orbit today. They are coming in Orbit v2.0.</p>
      <WaitlistForm source={source} />
    </div>
  )
}
