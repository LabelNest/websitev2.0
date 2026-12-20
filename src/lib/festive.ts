// Festive theme: when it runs, and whether a visitor sees it.
// Kept free of React so the rules can be tested on their own (festive.test.ts).

// Christmas and New Year dressing, switched on and off by date (IST) so nothing needs removing later:
//   8 Dec 2026 - 31 Dec 2026: Christmas.   1 Jan 2027 - 7 Jan 2027: New Year.   After that: nothing.
export const FESTIVE_FROM = Date.parse('2026-12-08T00:00:00+05:30')
export const FESTIVE_XMAS_UNTIL = Date.parse('2027-01-01T00:00:00+05:30')
export const FESTIVE_TO = Date.parse('2027-01-08T00:00:00+05:30')

export type FestiveMode = 'xmas' | 'ny'
export type FestivePref = 'on' | 'off'

// The visitor's own choice from the header switch, kept in this browser.
export const FESTIVE_PREF_KEY = 'ln-festive'
// Sent on window when the choice changes, so the decoration and every switch on the page follow at once.
export const FESTIVE_EVENT = 'ln-festive-change'

// Never decorated, whatever the visitor chose.
export const FESTIVE_HIDDEN = ['/gift', '/admin', '/unsubscribe']
// Plain unless the visitor turns the theme on: the free tools and the pages with forms to fill in.
export const FESTIVE_PLAIN_BY_DEFAULT = ['/tools', '/resources', '/contact', '/careers', '/partners', '/access', '/alumni/update', '/d', '/t', '/legal']

const under = (path: string, list: string[]) => list.some((p) => path === p || path.startsWith(`${p}/`))

export function festiveMode(now: number): FestiveMode | null {
  if (now < FESTIVE_FROM || now >= FESTIVE_TO) return null
  return now < FESTIVE_XMAS_UNTIL ? 'xmas' : 'ny'
}

export const festiveHiddenOn = (path: string) => under(path, FESTIVE_HIDDEN)

// Whether the decoration shows on this page. A choice the visitor made wins everywhere.
// With no choice: off for anyone whose device asks for reduced motion, off on the free tools and forms, on elsewhere.
export function festiveOn(path: string, pref: FestivePref | null, reducedMotion: boolean): boolean {
  if (festiveHiddenOn(path)) return false
  if (pref) return pref === 'on'
  if (reducedMotion) return false
  return !under(path, FESTIVE_PLAIN_BY_DEFAULT)
}

export function readFestivePref(): FestivePref | null {
  try {
    const v = localStorage.getItem(FESTIVE_PREF_KEY)
    return v === 'on' || v === 'off' ? v : null
  } catch { return null /* private mode */ }
}

export function saveFestivePref(pref: FestivePref) {
  try { localStorage.setItem(FESTIVE_PREF_KEY, pref) } catch { /* private mode: the choice lasts for this page only */ }
  window.dispatchEvent(new CustomEvent(FESTIVE_EVENT, { detail: pref }))
}

export function prefersReducedMotion(): boolean {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return false }
}
