// The email that carries a person's gift code. Sent from the no-reply mailbox through Access Admin's bulk mail route (Microsoft 365).
export interface GiftCodeMail { code: string; percent: number; atlasMonths: number; expiresAt: Date }

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string)
const when = (d: Date) => d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) + ' IST'

export const GIFT_CODE_SUBJECT = 'Your LabelNest gift code'

export function giftCodeHtml(m: GiftCodeMail): string {
  const F = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;"
  const bonus = m.atlasMonths > 0 ? ` Plus ${m.atlasMonths} extra month${m.atlasMonths === 1 ? '' : 's'} on Atlas.` : ''
  return `<!doctype html><html><body style="margin:0;padding:0;background:#0b1030;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b1030;"><tr><td align="center" style="padding:28px 14px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;border-radius:20px;overflow:hidden;background:#141a4a;">
<tr><td align="center" style="background:linear-gradient(135deg,#1b2370,#4b2a8f 55%,#b8336a);padding:34px 26px;">
  <div style="${F}font-size:13px;letter-spacing:3px;color:#ffd166;text-transform:uppercase;">LabelNest &nbsp;·&nbsp; Year-end gift</div>
  <div style="${F}font-size:30px;font-weight:800;color:#ffffff;margin-top:14px;">You got ${m.percent}% off.</div>
</td></tr>
<tr><td align="center" style="padding:30px 30px 8px;${F}color:#e6e9ff;font-size:16px;line-height:1.6;">
  Here is your code. Keep this email, it is the only place we send it.
  <div style="margin:22px 0 10px;background:#1c2360;border:2px dashed #ffd166;border-radius:14px;padding:18px;${F}font-size:30px;font-weight:800;letter-spacing:3px;color:#ffd166;">${esc(m.code)}</div>
  <div style="font-size:14px;color:#a9b0e8;">Valid until ${esc(when(m.expiresAt))}. Works once.</div>
</td></tr>
<tr><td style="padding:14px 30px 8px;${F}color:#e6e9ff;font-size:15px;line-height:1.65;">
  <b style="color:#ffd166;">How to use it</b><br>
  <b>Ascent</b>: ${m.percent}% off your first year.${esc(bonus)}<br>Sign in to NestLens (or create your account), open <b>Plans &amp; Credits</b>, choose <b>Upgrade plan</b>, pick <b>Ascent</b>, and enter the code at checkout.<br>
  NestHR, Orbit and Command: tell us the code when you book a call, and we will apply it.
</td></tr>
<tr><td align="center" style="padding:18px 30px 30px;">
  <a href="https://nestlens.labelnest.in/workspace/subscription" style="display:inline-block;background:#ffd166;color:#1a1340;${F}font-size:17px;font-weight:800;text-decoration:none;padding:14px 34px;border-radius:999px;">Open NestLens &rarr;</a>
</td></tr>
<tr><td align="center" style="background:#0f143c;padding:18px 24px;${F}font-size:12px;line-height:1.6;color:#8890d0;">
  You are getting this because this address was used to open a LabelNest gift. If that was not you, ignore this email.<br>This is an automated message from a no-reply address.
</td></tr>
</table></td></tr></table></body></html>`
}

export function giftCodeText(m: GiftCodeMail): string {
  const bonus = m.atlasMonths > 0 ? ` Plus ${m.atlasMonths} extra month${m.atlasMonths === 1 ? '' : 's'} on Atlas.` : ''
  return `You got ${m.percent}% off.\n\nYour code: ${m.code}\nValid until ${when(m.expiresAt)}. Works once.\n\nAscent: ${m.percent}% off your first year.${bonus} Sign in to NestLens (or create your account), open Plans & Credits, choose Upgrade plan, pick Ascent, and enter the code at checkout: https://nestlens.labelnest.in/workspace/subscription\nNestHR, Orbit and Command: tell us the code when you book a call.\n\nIf this was not you, ignore this email. This is a no-reply address.`
}

/** Sends the code to the address that claimed it. Returns true only when the mail gateway accepted it. */
export async function sendGiftCodeEmail(to: string, m: GiftCodeMail): Promise<boolean> {
  const url = process.env.MAIL_GATEWAY_URL
  const key = process.env.MAIL_GATEWAY_KEY
  if (!url || !key) return false
  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/api/mail/bulk`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gate-key': key },
      body: JSON.stringify({ app: 'website_admin', to, subject: GIFT_CODE_SUBJECT, html: giftCodeHtml(m), text: giftCodeText(m) }),
      signal: AbortSignal.timeout(8000),
    })
    return res.ok
  } catch {
    return false
  }
}
