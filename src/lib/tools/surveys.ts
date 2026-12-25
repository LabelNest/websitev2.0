// Short interest forms on Samaroh (about a minute each, email optional). Shown next to the fund tools.
export const FUND_SURVEYS: ReadonlyArray<{ href: string; title: string; line: string }> = [
  { href: 'https://samaroh.labelnest.in/lni/interest/DCIC0000005', title: 'Your quarter end', line: 'What takes your team the longest?' },
  { href: 'https://samaroh.labelnest.in/lni/interest/DCIC0000006', title: 'Help with DPDP', line: 'What would you want help with?' },
  { href: 'https://samaroh.labelnest.in/lni/interest/DCIC0000007', title: 'A weekly rule note', line: 'Would a plain weekly note on rule changes help?' },
  { href: 'https://samaroh.labelnest.in/lni/interest/DCIC0000008', title: 'Set up Command with us', line: 'Tell us about your fund.' },
]

export const WEBINAR_SURVEY = { href: 'https://samaroh.labelnest.in/lni/interest/DCIC0000004', title: 'Webinar: good is not fundable', line: 'A free 45-minute session for founders and incubator teams.' }
export const TOWN_SURVEY = { href: 'https://samaroh.labelnest.in/lni/interest/DCIC0000003', title: 'An angel chapter in your town', line: 'Ghar ke Angels: tell us what you think in two minutes.' }

export function surveysFor(audience: 'all' | 'funds' | 'founders' | 'incubators' | 'state-bodies') {
  if (audience === 'funds') return FUND_SURVEYS
  if (audience === 'founders' || audience === 'incubators') return [WEBINAR_SURVEY, TOWN_SURVEY]
  if (audience === 'state-bodies') return [TOWN_SURVEY]
  return [...FUND_SURVEYS, WEBINAR_SURVEY, TOWN_SURVEY]
}
