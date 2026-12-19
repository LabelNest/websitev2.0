// Styles for the free tools hub. Uses the site tokens (--text, --bg, --border, --night) so the pages match the rest of labelnest.in.
const CSS = `
.tlx{--low:#A82B2B;--lowbg:#F8E1E1;--mid:#B25E09;--midbg:#FBEBD3;--high:#1E6B3A;--highbg:#DDF0E3;--teal:#12706A;--tealbg:#E2F1EF}
.tlx-chips{margin:0 0 8px;display:grid;gap:12px}.tlx-chiprow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.tlx-chiplabel{font:600 13px var(--font-sans),sans-serif;color:var(--text3);min-width:74px;text-transform:uppercase;letter-spacing:.06em}
.tlx-chip{font:500 15px var(--font-sans),sans-serif;border:1px solid var(--border);background:var(--bg);color:var(--text);border-radius:99px;padding:9px 16px;min-height:44px;cursor:pointer;transition:background-color .15s,border-color .15s,color .15s}
.tlx-chip:hover{border-color:var(--teal)}.tlx-chip.on{background:var(--teal);border-color:var(--teal);color:#fff}.tlx-chip:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.tlx-chipnote{margin:0;font-size:14px;color:var(--text2)}.tlx-chipclear{background:none;border:0;padding:0;color:var(--teal);font:inherit;text-decoration:underline;cursor:pointer}
[hidden]{display:none!important}
.tl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px}
.tl-card{border:1px solid var(--border);background:var(--bg);padding:24px;display:flex;flex-direction:column;gap:10px}
.tl-card h3{font-family:var(--font-serif),serif;font-weight:400;font-size:24px;line-height:1.2;color:var(--text);margin:0}
.tl-card p{margin:0}
.tl-meta{font-size:13px;color:var(--text3)}
.tl-tag{display:inline-block;font:600 12px var(--font-sans),sans-serif;padding:2px 10px;border-radius:99px;background:var(--tealbg);color:var(--teal);align-self:flex-start}
.tl-tag.low{background:var(--lowbg);color:var(--low)}.tl-tag.mid{background:var(--midbg);color:var(--mid)}.tl-tag.high{background:var(--highbg);color:var(--high)}.tl-tag.ex{background:#ECE9DF;color:#4a4a4a}
.tl-edge{background:var(--night);color:var(--mutenight);border-left:4px solid #B58A3C;padding:18px 22px;margin:22px 0}
.tl-edge b{display:block;font-family:var(--font-serif),serif;font-weight:400;font-size:22px;color:var(--onnight);margin-bottom:4px}
.tl-shift{background:var(--tealbg);border:1px solid var(--teal);padding:22px;margin:32px 0}
.tl-shift h3{font-family:var(--font-serif),serif;font-weight:400;font-size:24px;color:#0E1A2B;margin:6px 0}
.tl-shift p{margin:0;color:#24413f}
.tl-notice{border:1px solid var(--border);padding:18px;margin:18px 0;background:var(--bg)}
.tl-bar{height:10px;background:#E8E4D8;border-radius:9px;overflow:hidden}.tl-bar i{display:block;height:100%;background:var(--teal)}
.tl-bar.low i{background:var(--low)}.tl-bar.mid i{background:var(--mid)}
.tl-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.tl-opts label{border:1.5px solid var(--border);padding:12px 6px;text-align:center;cursor:pointer;font-weight:600;min-height:48px;display:flex;align-items:center;justify-content:center;background:var(--bg);color:var(--text)}
.tl-opts input{position:absolute;opacity:0;pointer-events:none}
.tl-opts label:has(input:checked){background:var(--teal);color:#fff;border-color:var(--teal)}
.tl-opts label:has(input:focus-visible){outline:3px solid #B58A3C}
.tl-q{padding:18px 0;border-bottom:1px solid var(--border);color:var(--text)}.tl-q:last-child{border:0}
.tl-dial{width:170px;height:170px;border-radius:50%;display:grid;place-items:center;flex:none}
.tl-dial>div{width:136px;height:136px;border-radius:50%;background:var(--bg);display:grid;place-items:center;text-align:center;line-height:1.1}
.tl-dial b{font-family:var(--font-serif),serif;font-weight:400;font-size:44px;color:var(--text)}
.tl-row{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.tl-split{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:28px}
@media(max-width:860px){.tl-split{grid-template-columns:1fr}}
.tlx label.f{display:block;font-size:14px;font-weight:600;margin:14px 0 4px;color:var(--text)}
.tlx label.f small{font-weight:400;color:var(--text3)}
.tlx input[type=text],.tlx input[type=email],.tlx input[type=number],.tlx input[type=tel],.tlx select,.tlx textarea{width:100%;font:inherit;padding:11px 12px;border:1.5px solid var(--border);background:var(--bg);color:var(--text);min-height:44px;border-radius:2px}
.tlx .chk{display:flex;gap:10px;align-items:flex-start;font-size:14px;margin:10px 0;color:var(--text2)}.tlx .chk input{margin-top:3px;width:18px;height:18px;flex:none}
.tlx .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.tl-err{color:var(--low);font-size:14px;margin:8px 0 0}
.tl-ok{color:var(--high);font-size:14px;margin:8px 0 0}
.tl-code{font-family:ui-monospace,Consolas,monospace;background:#EFEBDD;padding:2px 8px;word-break:break-all;color:#1d2735}
.tlx table{width:100%;border-collapse:collapse;font-size:14px}.tlx th,.tlx td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--border);vertical-align:top;color:var(--text2)}.tlx th{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--text3)}
.tl-scroll{overflow-x:auto}
.tl-heat{display:grid;gap:3px;font-size:12px}.tl-heat div{padding:6px 2px;text-align:center;border-radius:3px;min-width:38px}.tl-heat .h{font-weight:600;color:var(--text3);font-size:11px}
.tl-kpi{font-family:var(--font-serif),serif;font-size:36px;line-height:1;color:var(--text)}
.tl-faq details{border-top:1px solid var(--border);padding:14px 0}.tl-faq summary{cursor:pointer;font-weight:600;color:var(--text)}.tl-faq p{margin:8px 0 0}
`
export default function ToolsStyle() { return <style>{CSS}</style> }
