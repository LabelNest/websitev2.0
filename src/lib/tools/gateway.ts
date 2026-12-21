/** Internal blind copy of every free-tools email, so the team can see what went out. Set TOOLS_MAIL_BCC to another LabelNest address to change it, or to "off" to stop. */
const BCC_DEFAULT = 'partnership@labelnest.in'
export function toolsMailBcc(): string | undefined {
  const v = (process.env.TOOLS_MAIL_BCC ?? BCC_DEFAULT).trim().toLowerCase()
  return v && v !== 'off' ? v : undefined
}

/**
 * Sends through Access Admin's mail gateway (Microsoft 365 no-reply mailbox), the same route the year-end gift uses. Returns true only when accepted.
 * Every message is blind-copied to the team mailbox, except mail that carries a private one-time link (group verify, group recovery, deletion confirm):
 * pass { bcc: false } for those so nobody reading the shared mailbox can act on the person's behalf.
 */
export async function sendMail(to: string, subject: string, html: string, text: string, opts: { bcc?: boolean } = {}): Promise<boolean> {
  const url = process.env.MAIL_GATEWAY_URL
  const key = process.env.MAIL_GATEWAY_KEY
  if (!url || !key) return false
  const bcc = opts.bcc === false ? undefined : toolsMailBcc()
  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/api/mail/bulk`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gate-key': key },
      body: JSON.stringify({ app: 'website_admin', to, subject, html, text, ...(bcc ? { bcc } : {}) }),
      signal: AbortSignal.timeout(10000),
    })
    return res.ok
  } catch {
    return false
  }
}
