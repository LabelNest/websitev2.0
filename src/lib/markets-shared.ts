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
