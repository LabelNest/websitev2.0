import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sendMail, toolsMailBcc } from './gateway.ts'

type Sent = { url: string; body: Record<string, unknown> }
function stubFetch(sent: Sent[]): void {
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    sent.push({ url: String(url), body: JSON.parse(String(init?.body)) as Record<string, unknown> })
    return new Response('{}', { status: 200 })
  }) as typeof fetch
}

test('free-tools mail is blind-copied to the team mailbox by default', async () => {
  process.env.MAIL_GATEWAY_URL = 'https://gate.example'
  process.env.MAIL_GATEWAY_KEY = 'k'
  delete process.env.TOOLS_MAIL_BCC
  const sent: Sent[] = []
  stubFetch(sent)
  assert.equal(await sendMail('a@x.com', 's', '<p>h</p>', 't'), true)
  assert.equal(sent[0]!.body.bcc, 'partnership@labelnest.in')
  assert.equal(sent[0]!.body.to, 'a@x.com')
})

test('mail with a private one-time link is not blind-copied', async () => {
  const sent: Sent[] = []
  stubFetch(sent)
  await sendMail('a@x.com', 's', '<p>h</p>', 't', { bcc: false })
  assert.equal('bcc' in sent[0]!.body, false)
})

test('TOOLS_MAIL_BCC can change or switch off the copy', () => {
  process.env.TOOLS_MAIL_BCC = 'Other@LabelNest.in'
  assert.equal(toolsMailBcc(), 'other@labelnest.in')
  process.env.TOOLS_MAIL_BCC = 'off'
  assert.equal(toolsMailBcc(), undefined)
  delete process.env.TOOLS_MAIL_BCC
  assert.equal(toolsMailBcc(), 'partnership@labelnest.in')
})
