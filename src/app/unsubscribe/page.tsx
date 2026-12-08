import { cleanAddress, validUnsubscribeToken } from '@/lib/unsubscribe'

export const metadata = { title: 'Unsubscribe — LabelNest', robots: { index: false } }

// A confirm button (not an automatic unsubscribe on open), so mail scanners that pre-open links cannot unsubscribe anyone.
export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ e?: string; t?: string; done?: string }> }) {
  const { e = '', t = '', done } = await searchParams
  const email = cleanAddress(e)
  const ok = validUnsubscribeToken(email, t)
  const box = { maxWidth: 480, margin: '12vh auto', padding: '32px 28px', fontFamily: 'Segoe UI, Helvetica, Arial, sans-serif', textAlign: 'center' as const, border: '1px solid #e5e7eb', borderRadius: 16 }
  if (done) return <main style={box}><h1 style={{ fontSize: 24 }}>You are unsubscribed.</h1><p style={{ color: '#4b5563' }}>You will not receive emails from LabelNest to that address any more. Thank you for being with us.</p></main>
  if (!ok) return <main style={box}><h1 style={{ fontSize: 24 }}>This link is not valid.</h1><p style={{ color: '#4b5563' }}>Please use the unsubscribe link from the email, or write to contact@labelnest.in.</p></main>
  return (
    <main style={box}>
      <h1 style={{ fontSize: 24 }}>Unsubscribe</h1>
      <p style={{ color: '#4b5563' }}>Stop LabelNest emails to <b>{email}</b>?</p>
      <form method="post" action="/api/unsubscribe">
        <input type="hidden" name="e" value={email} />
        <input type="hidden" name="t" value={t} />
        <button type="submit" style={{ background: '#1b2370', color: '#fff', border: 0, borderRadius: 999, padding: '12px 28px', fontSize: 16, cursor: 'pointer' }}>Yes, unsubscribe me</button>
      </form>
    </main>
  )
}
