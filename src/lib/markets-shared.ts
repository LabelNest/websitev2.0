// Pure helpers for the /markets pages (no database here, so they can be tested).

/** A country page is offered to search engines only with at least this many organisations. */
export const MIN_ORGANISATIONS = 200

export const isIndexable = (organisations: number): boolean => organisations >= MIN_ORGANISATIONS

export const countrySlug = (name: string): string =>
  name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const WITH_THE = new Set(['United States', 'United Kingdom', 'United Arab Emirates', 'Netherlands', 'Cayman Islands', 'Philippines'])

/** "India", "the United States" */
export const inSentence = (name: string): string => (WITH_THE.has(name) ? `the ${name}` : name)

export const fmt = (n: number): string => n.toLocaleString('en-US')

/** Longest title that still fits 60 characters once the layout adds " | LabelNest". */
export function countryTitle(name: string): string {
  const room = 60 - ' | LabelNest'.length
  const options = [`${name} private markets: funds and managers`, `${name} private markets: funds`, `${name} private markets`]
  return options.find((t) => t.length <= room) ?? name
}

/** A description of 110 to 160 characters. Zero counts are left out. */
export function countryDescription(c: { name: string; funds: number; managers: number; providers: number; companies: number }): string {
  const parts = (
    [
      [c.funds, 'investment funds'],
      [c.managers, 'fund managers'],
      [c.providers, 'investors in funds'],
      [c.companies, 'companies'],
    ] as [number, string][]
  ).filter(([n]) => n > 0).map(([n, label]) => `${fmt(n)} ${label}`)
  const list = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items.join(''))
  const main = list(parts.filter((p) => !p.endsWith('investors in funds')))
  const where = `in ${inSentence(c.name)}, tracked by NestLens`
  const options = [
    `${list(parts)} ${where}, with breakdowns by city, fund type and year.`,
    `${main} ${where}, with breakdowns by city, fund type and year.`,
    `${main} ${where}, by city, fund type and year.`,
    `${main} ${where}.`,
    `Private markets ${where}: investment funds, fund managers, investors and companies, with breakdowns by city.`,
  ]
  return options.find((d) => d.length >= 110 && d.length <= 160) ?? options[options.length - 1]
}
