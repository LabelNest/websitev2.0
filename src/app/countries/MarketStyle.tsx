const CSS = `
.mk .mk-h1{font-size:clamp(36px,5vw,64px);margin:8px 0 16px}
.mk .mk-note{font-size:14px;color:var(--text3);margin:8px 0}
.mk-actions{display:flex;flex-wrap:wrap;gap:12px;margin:20px 0 32px}
.mk-totals{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:1px;background:var(--border);border:1px solid var(--border)}
.mk-totals>div{background:var(--bg);padding:20px;display:flex;flex-direction:column;gap:6px}
.mk-totals b{font-family:var(--font-serif),serif;font-weight:400;font-size:34px;color:var(--text);font-variant-numeric:tabular-nums}
.mk-totals span{font-size:13px;color:var(--text2)}
.mk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:20px;margin-top:20px}
.mk-card{border:1px solid var(--border);background:var(--bg);padding:24px;margin-top:20px;color:var(--text)}
.mk-grid .mk-card{margin-top:0}
.mk-card h2{font-family:var(--font-serif),serif;font-weight:400;font-size:26px;margin:0 0 6px}
.mk-card h3{font-size:17px;margin:18px 0 4px}
.mk-card p{margin:0 0 10px}
.mk-bar{display:grid;grid-template-columns:minmax(110px,190px) 1fr 64px;gap:10px;align-items:center;font-size:14px;padding:4px 0}
.mk-track{display:block;height:10px;background:var(--border);border-radius:5px;overflow:hidden}
.mk-track i{display:block;height:100%;background:#12706A}
.mk-bar strong,.mk-row strong,.mk-card td{text-align:right;font-variant-numeric:tabular-nums}
.mk-row{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--border)}
.mk-scroll{overflow-x:auto}
.mk-tall{max-height:520px;overflow-y:auto}
.mk-group{font-family:var(--font-serif),serif;font-weight:400;font-size:26px;color:var(--text);margin:0}
.mk .mk-group+.mk-note{margin-bottom:14px}
.mk-card table{width:100%;border-collapse:collapse;font-size:14px;min-width:480px}
.mk-card th,.mk-card td{padding:10px 8px;border-bottom:1px solid var(--border);text-align:right}
.mk-card th:first-child{text-align:left}
.mk-method{font-size:13px;color:var(--text3);margin-top:28px;max-width:760px}
.mk-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px;margin-top:28px}
.mk-list a{border:1px solid var(--border);padding:18px;text-decoration:none;color:var(--text);display:flex;justify-content:space-between;gap:10px}
`

export default function MarketStyle() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />
}
