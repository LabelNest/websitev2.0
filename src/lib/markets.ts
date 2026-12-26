// Read-only counts for the /markets pages. Only records published on NestLens are counted.
import { cache } from 'react'
import { sql } from './db'
import { countrySlug } from './markets-shared'

export interface Count { label: string; n: number }
export interface CityRow { city: string; total: number; managers: number; companies: number }
export interface CountryIndex { name: string; slug: string; organisations: number; latest: string }
export interface Market extends CountryIndex {
  managers: number
  providers: number
  companies: number
  partners: number
  builders: number
  funds: number
  cities: CityRow[]
  fundTypes: Count[]
  untypedFunds: number
  vintages: Count[]
  sebi: Count[]
  gift: Count[]
  sectors: Count[]
  providerTypes: Count[]
  events: Count[]
  topManagerCity: string | null
  topManagers: Count[]
}

export const getCountries = cache(async (): Promise<CountryIndex[]> => {
  const rows = await sql`
    WITH e AS (
      SELECT hq_country AS c, created_at::timestamptz AS at FROM an_gp_profile WHERE deleted_at IS NULL AND visible_in_nestlens
      UNION ALL SELECT hq_country, created_at::timestamptz FROM an_lp_profile WHERE deleted_at IS NULL AND visible_in_nestlens
      UNION ALL SELECT hq_country, created_at::timestamptz FROM an_pc_profile WHERE deleted_at IS NULL AND visible_in_nestlens
      UNION ALL SELECT hq_country, created_at::timestamptz FROM an_sp_profile WHERE deleted_at IS NULL AND visible_in_nestlens
      UNION ALL SELECT country, created_at::timestamptz FROM an_venture_studios WHERE deleted_at IS NULL AND visible_in_nestlens
    )
    SELECT c AS name, count(*)::int AS organisations, to_char(max(at), 'YYYY-MM-DD') AS latest
      FROM e WHERE NULLIF(btrim(c), '') IS NOT NULL GROUP BY c ORDER BY 2 DESC`
  return (rows as Omit<CountryIndex, 'slug'>[]).map((r) => ({ ...r, slug: countrySlug(r.name) }))
})

export const getMarket = cache(async (slug: string): Promise<Market | null> => {
  const country = (await getCountries()).find((c) => c.slug === slug)
  if (!country) return null
  const name = country.name

  const cityRows = (await sql`
    WITH e AS (
      SELECT 'managers' AS k, hq_city AS city FROM an_gp_profile WHERE deleted_at IS NULL AND visible_in_nestlens AND hq_country = ${name}
      UNION ALL SELECT 'providers', hq_city FROM an_lp_profile WHERE deleted_at IS NULL AND visible_in_nestlens AND hq_country = ${name}
      UNION ALL SELECT 'companies', hq_city FROM an_pc_profile WHERE deleted_at IS NULL AND visible_in_nestlens AND hq_country = ${name}
      UNION ALL SELECT 'partners', hq_city FROM an_sp_profile WHERE deleted_at IS NULL AND visible_in_nestlens AND hq_country = ${name}
      UNION ALL SELECT 'builders', city FROM an_venture_studios WHERE deleted_at IS NULL AND visible_in_nestlens AND country = ${name}
    ), n AS (
      SELECT k, CASE
          WHEN NULLIF(btrim(city), '') IS NULL THEN NULL
          WHEN city ~* 'gift' THEN 'GIFT City'
          WHEN lower(btrim(city)) IN ('new delhi', 'delhi') THEN 'Delhi'
          WHEN city ~* '^(bengaluru|bangalore)' THEN 'Bengaluru'
          WHEN city ~* '^(gurugram|gurgaon)' THEN 'Gurugram'
          ELSE initcap(btrim(city)) END AS city
        FROM e
    )
    SELECT k, city, count(*)::int AS n FROM n GROUP BY k, city`) as { k: string; city: string | null; n: number }[]

  const byKind: Record<string, number> = {}
  const byCity = new Map<string, CityRow>()
  for (const r of cityRows) {
    byKind[r.k] = (byKind[r.k] ?? 0) + r.n
    if (!r.city) continue
    const row = byCity.get(r.city) ?? { city: r.city, total: 0, managers: 0, companies: 0 }
    row.total += r.n
    if (r.k === 'managers') row.managers += r.n
    if (r.k === 'companies') row.companies += r.n
    byCity.set(r.city, row)
  }
  const allCities = [...byCity.values()]
  const cities = [...allCities].sort((a, b) => b.total - a.total).slice(0, 10)
  const managerCity = [...allCities].sort((a, b) => b.managers - a.managers)[0]

  const [fundRows, sectorRows, providerRows, eventRows, topRows] = await Promise.all([
    sql`
      SELECT NULLIF(btrim(fund_type), '') AS type, vintage_year AS vintage,
             CASE WHEN registration_number ~* '^IN/AIF[123]/' THEN 'sebi' WHEN registration_number ~* '^IFSC/' THEN 'gift' END AS register,
             CASE WHEN fund_category = 'Retail Scheme' THEN 'Retail scheme'
                  ELSE 'Category ' || (ARRAY['I','II','III'])[NULLIF(substring(upper(registration_number) from '^(?:IN|IFSC)/AIF([123])/'), '')::int] END AS category,
             count(*)::int AS n
        FROM an_fund_master
       WHERE deleted_at IS NULL AND visible_in_nestlens AND COALESCE(fund_type, '') <> 'BDC' AND COALESCE(country, domicile_country) = ${name}
       GROUP BY 1, 2, 3, 4`,
    sql`
      SELECT btrim(s) AS label, count(*)::int AS n
        FROM an_pc_profile p, unnest(string_to_array(p.sector, ',')) AS s
       WHERE p.deleted_at IS NULL AND p.visible_in_nestlens AND p.hq_country = ${name} AND btrim(s) NOT IN ('', 'Other')
       GROUP BY 1 ORDER BY 2 DESC LIMIT 10`,
    sql`
      SELECT btrim(lp_type) AS label, count(*)::int AS n FROM an_lp_profile
       WHERE deleted_at IS NULL AND visible_in_nestlens AND hq_country = ${name} AND NULLIF(btrim(lp_type), '') IS NOT NULL
       GROUP BY 1 ORDER BY 2 DESC LIMIT 6`,
    sql`
      SELECT initcap(event_category) AS label, count(*)::int AS n FROM an_events
       WHERE deleted_at IS NULL AND visible_in_nestlens AND event_date BETWEEN current_date - 365 AND current_date
         AND NULLIF(btrim(event_category), '') IS NOT NULL
         AND primary_entity_id IN (
           SELECT entity_id FROM an_gp_profile WHERE hq_country = ${name} AND deleted_at IS NULL AND entity_id IS NOT NULL
           UNION SELECT entity_id FROM an_pc_profile WHERE hq_country = ${name} AND deleted_at IS NULL AND entity_id IS NOT NULL
           UNION SELECT id FROM an_pc_profile WHERE hq_country = ${name} AND deleted_at IS NULL)
       GROUP BY 1 ORDER BY 2 DESC LIMIT 6`,
    // Ranked by funds of this country only, so a foreign house with one local fund does not top a local list.
    managerCity
      ? sql`
        SELECT g.name AS label, count(f.id)::int AS n
          FROM an_gp_profile g
          JOIN an_fund_master f ON (f.gp_entity_id = g.entity_id OR f.gp_entity_id = g.id)
           AND f.deleted_at IS NULL AND f.visible_in_nestlens AND COALESCE(f.country, f.domicile_country) = ${name}
         WHERE g.deleted_at IS NULL AND g.visible_in_nestlens AND g.hq_country = ${name} AND lower(btrim(g.hq_city)) = lower(${managerCity.city})
         GROUP BY g.id, g.name HAVING count(f.id) >= 3 ORDER BY 2 DESC, 1 LIMIT 10`
      : Promise.resolve([]),
  ])

  const funds = fundRows as { type: string | null; vintage: number | null; register: string | null; category: string | null; n: number }[]
  const tally = (pick: (r: (typeof funds)[number]) => string | null): Count[] => {
    const m = new Map<string, number>()
    for (const r of funds) {
      const key = pick(r)
      if (key) m.set(key, (m.get(key) ?? 0) + r.n)
    }
    return [...m].map(([label, n]) => ({ label, n })).sort((a, b) => b.n - a.n)
  }
  const thisYear = new Date().getFullYear()
  const total = funds.reduce((s, r) => s + r.n, 0)
  const types = tally((r) => (r.type === 'Other' ? null : r.type))

  return {
    ...country,
    managers: byKind.managers ?? 0,
    providers: byKind.providers ?? 0,
    companies: byKind.companies ?? 0,
    partners: byKind.partners ?? 0,
    builders: byKind.builders ?? 0,
    funds: total,
    cities,
    fundTypes: types.slice(0, 9),
    untypedFunds: total - types.reduce((s, t) => s + t.n, 0),
    vintages: tally((r) => (r.vintage && r.vintage > thisYear - 12 && r.vintage <= thisYear ? String(r.vintage) : null)).sort((a, b) => a.label.localeCompare(b.label)),
    sebi: tally((r) => (r.register === 'sebi' ? r.category : null)),
    gift: tally((r) => (r.register === 'gift' ? r.category : null)),
    sectors: sectorRows as Count[],
    providerTypes: providerRows as Count[],
    events: eventRows as Count[],
    topManagerCity: managerCity?.city ?? null,
    topManagers: topRows as Count[],
  }
})
