import { surveysFor } from '@/lib/tools/surveys'

// Opens in a new tab so the visitor keeps the tool and their answers.
export default function Surveys({ audience = 'all' }: { audience?: Parameters<typeof surveysFor>[0] }) {
  if (surveysFor(audience).length === 0) return null
  return (
    <div style={{ marginTop: 32 }}>
      <h2 className="ln-h3" style={{ marginBottom: 12 }}>Tell us in a minute</h2>
      <div className="tl-grid">
        {surveysFor(audience).map((s) => (
          <div className="tl-card" key={s.href}>
            <h3>{s.title}</h3>
            <p>{s.line}</p>
            <a href={s.href} target="_blank" rel="noopener" className="ln-btn line" style={{ alignSelf: 'flex-start' }}>Answer</a>
          </div>
        ))}
      </div>
    </div>
  )
}
