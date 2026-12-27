export const length = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

export const WATCHED_KEY = 'ln_demo_watched'

export const CSS = `
.dm-chips{display:flex;flex-wrap:wrap;gap:8px}
.dm-chip{font:600 13px var(--font-sans),system-ui,sans-serif;padding:8px 14px;border-radius:99px;border:1px solid var(--border);background:var(--surface);color:var(--text2);cursor:pointer;text-decoration:none}
.dm-chip:hover{border-color:var(--text)}
.dm-chip[aria-pressed="true"]{background:var(--text);border-color:var(--text);color:var(--bg)}
.dm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:22px}
.dm-card{display:block;text-decoration:none;color:inherit;background:var(--surface);border:1px solid var(--border);transition:transform .2s,box-shadow .2s}
.dm-card:hover{transform:translateY(-3px);box-shadow:0 24px 40px -28px rgba(14,27,46,.45)}
.dm-thumb{position:relative;aspect-ratio:16/9;background:#0E1B2E}
.dm-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.dm-time{position:absolute;right:8px;bottom:8px;font:600 12px var(--font-sans),system-ui,sans-serif;background:rgba(0,0,0,.75);color:#fff;border-radius:6px;padding:3px 7px}
.dm-card b{display:block;font-family:var(--font-serif),serif;font-weight:400;font-size:22px;line-height:1.15;color:var(--text);margin:6px 0 6px}
.dm-meta{font:600 11px var(--font-sans),system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--text3)}
.dm-search{font:400 15px var(--font-sans),system-ui,sans-serif;padding:12px 16px;border:1px solid var(--border);background:var(--surface);color:var(--text);width:100%;max-width:420px}
.dm-stage{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(260px,1fr);gap:24px;align-items:start}
@media (max-width:900px){.dm-stage{grid-template-columns:1fr}}
.dm-list{display:flex;flex-direction:column;border-top:1px solid var(--text)}
.dm-list button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;justify-content:space-between;gap:12px;padding:13px 6px;border-bottom:1px solid var(--border);font-size:14.5px;color:var(--text2)}
.dm-list button:hover{color:var(--text)}
.dm-list button:focus-visible{outline:2px solid var(--text)}
.dm-list button[aria-current="true"]{color:var(--text);font-weight:700}
.dm-guide details{border-top:1px solid var(--border);padding:18px 0}
.dm-guide details:last-child{border-bottom:1px solid var(--border)}
.dm-guide summary{cursor:pointer;font-family:var(--font-serif),serif;font-size:22px;color:var(--text);list-style:none}
.dm-guide summary::-webkit-details-marker{display:none}
.dm-guide summary::after{content:"+";float:right}
.dm-guide details[open] summary::after{content:"–"}
.dm-guide ol{margin:14px 0 0;padding-left:20px;max-width:48em;line-height:1.7;color:var(--text2)}
`
