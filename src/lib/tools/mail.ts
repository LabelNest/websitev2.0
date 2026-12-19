import { TOOL_BY_ID, EDGE, PRODUCT_NAME } from './configs'
import { resultFromAreaScores } from './engine'
import type { ToolConfig, Utm } from './types'
import { SITE } from './server'

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string)
const F = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;"

/** Sends through Access Admin's mail gateway (Microsoft 365 no-reply mailbox), the same route the year-end gift uses. Returns true only when accepted. */
export async function sendMail(to: string, subject: string, html: string, text: string): Promise<boolean> {
  const url = process.env.MAIL_GATEWAY_URL
  const key = process.env.MAIL_GATEWAY_KEY
  if (!url || !key) return false
  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/api/mail/bulk`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gate-key': key },
      body: JSON.stringify({ app: 'website_admin', to, subject, html, text }),
      signal: AbortSignal.timeout(10000),
    })
    return res.ok
  } catch {
    return false
  }
}

const shell = (inner: string, foot: string) => `<!doctype html><html><body style="margin:0;background:#f4f1ea;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e3ded2;">
<tr><td style="background:#0E1A2B;padding:18px 26px;${F}font-size:18px;color:#ffffff;">LabelNest</td></tr>
<tr><td style="padding:26px;${F}font-size:16px;line-height:1.6;color:#1d2735;">${inner}</td></tr>
<tr><td style="padding:16px 26px;background:#f4f1ea;${F}font-size:12px;line-height:1.6;color:#5b6472;">${foot}</td></tr>
</table></td></tr></table></body></html>`

const btn = (href: string, label: string) => `<a href="${esc(href)}" style="display:inline-block;background:#12706A;color:#ffffff;${F}font-weight:600;text-decoration:none;padding:12px 22px;border-radius:4px;">${esc(label)}</a>`

export function withUtm(href: string, utm: Utm, medium: string, content: string, campaign?: string): string {
  const u = new URL(href)
  u.searchParams.set('utm_source', utm.source || 'labelnest-tools')
  u.searchParams.set('utm_medium', utm.medium || medium)
  u.searchParams.set('utm_campaign', campaign || utm.campaign || 'free-tools')
  u.searchParams.set('utm_content', content)
  if (utm.term) u.searchParams.set('utm_term', utm.term)
  return u.toString()
}

export const PRODUCT_TRIAL_URL: Record<'orbit' | 'command' | 'ascent', string> = {
  orbit: process.env.TOOLS_TRIAL_URL_ORBIT || 'https://orbit.labelnest.in',
  command: process.env.TOOLS_TRIAL_URL_COMMAND || 'https://nestlens.labelnest.in',
  ascent: process.env.TOOLS_TRIAL_URL_ASCENT || 'https://ascent.labelnest.in',
}
export const WALKTHROUGH_URL = `${SITE}/contact`

export interface ResultMailData { toolId: string; areaScores: number[]; resultToken: string; unsubToken: string; name: string | null; utm: Utm }

function parts(d: ResultMailData) {
  const t: ToolConfig = TOOL_BY_ID[d.toolId]
  const r = resultFromAreaScores(t, d.areaScores)
  const product = PRODUCT_NAME[t.product]
  const trial = withUtm(PRODUCT_TRIAL_URL[t.product], d.utm, 'email', t.id)
  const walk = withUtm(WALKTHROUGH_URL, d.utm, 'email', t.id)
  const report = `${SITE}/tools/result/${d.resultToken}`
  const unsub = `${SITE}/api/tools/unsub?t=${d.unsubToken}`
  const hello = d.name ? `Hi ${esc(d.name.split(' ')[0])},` : 'Hi,'
  const foot = `You are getting this because you asked for your ${esc(t.title)} report at labelnest.in/tools. <a href="${esc(unsub)}" style="color:#5b6472;">Unsubscribe</a> · <a href="${SITE}/tools/delete" style="color:#5b6472;">Delete my data</a>`
  return { t, r, product, trial, walk, report, unsub, hello, foot }
}

export function emailD0(d: ResultMailData): { subject: string; html: string; text: string } {
  const { t, r, product, trial, walk, report, hello, foot, unsub } = parts(d)
  const gaps = r.gaps.map((g, i) => `${i + 1}. ${g.name}: ${g.score}/${g.max}`).join('<br>')
  const subject = `Your ${t.title}: ${r.total}/${r.max}, ${r.band.label}`
  const html = shell(`<p>${hello}</p><p>You scored <b>${r.total} out of ${r.max}</b>. Band: <b>${esc(r.band.label)}</b>.</p><p>${esc(r.band.line)}</p><p><b>Your three biggest gaps</b><br>${gaps}</p><p>${btn(report, 'View the full report')}</p><p>Next step: <a href="${esc(trial)}">${esc(t.cta.primary.toLowerCase())}</a>, or <a href="${esc(walk)}">${esc(t.cta.secondary.toLowerCase())}</a>. ${esc(product)} fixes your weakest area, ${esc(r.gaps[0].name)}, first.</p>`, foot)
  const text = `${r.total}/${r.max}, ${r.band.label}\n${r.band.line}\n\nBiggest gaps:\n${r.gaps.map((g, i) => `${i + 1}. ${g.name}: ${g.score}/${g.max}`).join('\n')}\n\nFull report: ${report}\nNext step: ${trial}\nUnsubscribe: ${unsub}`
  return { subject, html, text }
}

/** Day 1: the weakest area in detail, while the result is fresh. */
export function emailD1(d: ResultMailData): { subject: string; html: string; text: string } {
  const { t, r, product, trial, hello, foot, unsub } = parts(d)
  const g = r.gaps[0]
  const subject = `Your biggest gap: ${g.name}`
  const html = shell(`<p>${hello}</p><p>Your ${esc(t.title)} showed <b>${esc(g.name)}</b> as your lowest area (${Math.round(g.pct * 100)}%).</p><p>${esc(g.fix)}</p><p>${btn(trial, `See the fix in ${product}`)}</p>`, foot)
  return { subject, html, text: `${g.name} was your lowest area (${Math.round(g.pct * 100)}%).\n\n${g.fix}\n\nSee it in ${product}: ${trial}\nUnsubscribe: ${unsub}` }
}

/** Day 2: the second gap, with a soft offer of a walkthrough. */
export function emailD2(d: ResultMailData): { subject: string; html: string; text: string } {
  const { r, walk, hello, foot, unsub } = parts(d)
  const g = r.gaps[1] ?? r.gaps[0]
  const subject = `Next on the list: ${g.name}`
  const html = shell(`<p>${hello}</p><p>The second gap on your report is <b>${esc(g.name)}</b>. ${esc(g.fix)}</p><p>Fixing your top two gaps removes most of the chasing. A 20-minute walkthrough shows how, on your own records.</p><p>${btn(walk, 'Book 20 minutes')}</p>`, foot)
  return { subject, html, text: `The second gap on your report is ${g.name}. ${g.fix}\n\nBook 20 minutes: ${walk}\nUnsubscribe: ${unsub}` }
}

/** Day 5: the offer, again. */
export function emailD5(d: ResultMailData): { subject: string; html: string; text: string } {
  const { t, r, product, trial, walk, hello, foot, unsub } = parts(d)
  const subject = `Your offer: ${t.cta.primary.toLowerCase()}`
  const html = shell(`<p>${hello}</p><p>Your top gaps were ${esc(r.gaps.map((g) => g.name).join(', '))}. The quickest way to see ${esc(product)} fix them is with your own data in it.</p><p>${btn(trial, t.cta.primary)}</p><p>Or <a href="${esc(walk)}">${esc(t.cta.secondary.toLowerCase())}</a>. No pressure, and you can unsubscribe at any time.</p>`, foot)
  return { subject, html, text: `Your top gaps: ${r.gaps.map((g) => g.name).join(', ')}.\n${t.cta.primary}: ${trial}\nOr ${t.cta.secondary.toLowerCase()}: ${walk}\nUnsubscribe: ${unsub}` }
}

const SENDER_FOOT = 'You are getting this because this address was used to create a group at labelnest.in/tools. If that was not you, ignore this email.'

export function emailVerify(name: string, groupName: string, verifyUrl: string) {
  const subject = 'Confirm your email to activate your group'
  const html = shell(`<p>Hi ${esc(name.split(' ')[0])},</p><p>Open this one-time link to confirm your email and activate <b>${esc(groupName)}</b>. It works for 24 hours. There is no password.</p><p>${btn(verifyUrl, 'Confirm and open my group')}</p>`, SENDER_FOOT)
  return { subject, html, text: `Confirm your email to activate ${groupName}: ${verifyUrl}\nThe link works for 24 hours.` }
}

export function emailGroupLive(name: string, groupName: string, respondentUrl: string, dashUrl: string, review: boolean) {
  const subject = review ? `${groupName}: confirmed, under a short review` : `${groupName} is live`
  const note = review ? '<p><b>Your group is under a short review</b> because it was created with a personal email address. It usually clears within a working day. Your dashboard link below already works; respondents can start once the review is done.</p>' : ''
  const html = shell(`<p>Hi ${esc(name.split(' ')[0])},</p>${note}<p><b>1. Send this link to your respondents</b><br><a href="${esc(respondentUrl)}">${esc(respondentUrl)}</a><br>It can only start the test. It never shows results.</p><p><b>2. Keep this link private</b><br><a href="${esc(dashUrl)}">${esc(dashUrl)}</a><br>This is your dashboard. Anyone with this link can see your group results, so do not forward it. If you lose it, ask for a fresh one-time link at labelnest.in/d/recover.</p>`, SENDER_FOOT)
  return { subject, html, text: `${groupName}\n\nRespondent link (share): ${respondentUrl}\nDashboard (private): ${dashUrl}` }
}

export function emailMilestone(name: string, groupName: string, n: number, dashUrl: string) {
  const subject = `${groupName}: ${n} responses are in`
  const html = shell(`<p>Hi ${esc(name.split(' ')[0])},</p><p>Your group has reached <b>${n} responses</b>.${n === 3 ? ' Group results are now visible.' : ''}</p><p>${btn(dashUrl, 'Open my dashboard')}</p><p>This link is only for you. Do not forward it.</p>`, SENDER_FOOT)
  return { subject, html, text: `${groupName} has ${n} responses. Dashboard (private): ${dashUrl}` }
}

export function emailRecover(name: string, groupName: string, dashUrl: string) {
  const subject = `Your fresh dashboard link for ${groupName}`
  const html = shell(`<p>Hi ${esc(name.split(' ')[0])},</p><p>Here is a fresh private link to your dashboard. Any earlier dashboard link has stopped working.</p><p>${btn(dashUrl, 'Open my dashboard')}</p>`, SENDER_FOOT)
  return { subject, html, text: `Fresh dashboard link for ${groupName} (private): ${dashUrl}` }
}

export function emailDeleteConfirm(confirmUrl: string) {
  const subject = 'Confirm: delete my LabelNest tools data'
  const html = shell(`<p>Someone asked to delete the free tools results and email stored against this address. If that was you, confirm below. Your results, email and any follow-up emails will be removed. If it was not you, ignore this email and nothing happens.</p><p>${btn(confirmUrl, 'Yes, delete my data')}</p>`, 'This link works for 24 hours.')
  return { subject, html, text: `Confirm deletion of your LabelNest tools data: ${confirmUrl}\nIf this was not you, ignore this email.` }
}

export function emailWaitlist(): { subject: string; html: string; text: string } {
  const subject = 'You are on the Orbit v2.0 waitlist'
  const html = shell('<p>You are on the list. You will be among the first to get access to Orbit v2.0, which adds grants, infrastructure and governance records. We will only email you about v2.0 access.</p>', 'You asked to join the Orbit v2.0 waitlist at labelnest.in/tools. Reply to this email to be removed.')
  return { subject, html, text: 'You are on the Orbit v2.0 waitlist. We will only email you about v2.0 access.' }
}

export { EDGE }
