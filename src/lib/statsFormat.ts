// Client-safe helper (no database import): splits "US$5.0M" into prefix, number, decimals, suffix for the count-up.
export function parseValue(v: string): { pre: string; num: number | null; dec: number; suf: string } {
  const m = v.match(/^(\D*?)(\d[\d,]*(?:\.(\d+))?)(.*)$/)
  if (!m) return { pre: '', num: null, dec: 0, suf: v }
  return { pre: m[1], num: Number(m[2].replace(/,/g, '')), dec: m[3] ? m[3].length : 0, suf: m[4] }
}
