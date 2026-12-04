import Link from 'next/link'

// Slim strip at the top of the home page pointing to the Year 1 annual review.
export default function AnnualReviewBanner() {
  return (
    <div style={{ background: 'rgba(75,63,224,.07)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ padding: '12px 20px', textAlign: 'center' }}>
        <Link
          href="/annual-review/year-1"
          style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap', rowGap: 4 }}
        >
          <span style={{ background: '#4B3FE0', color: '#fff', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, letterSpacing: '.04em', textTransform: 'uppercase' }}>Annual Review</span>
          Read our Year 1 review: what we built, what failed and what is next
          <span style={{ color: '#4B3FE0' }}>→</span>
        </Link>
      </div>
    </div>
  )
}
