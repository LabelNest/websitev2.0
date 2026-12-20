import { NextResponse } from 'next/server'
import { getStats } from '@/lib/stats'

// Public, read-only. The NestLens sign-in page reads this so both sites show the same numbers.
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' }
export async function GET() {
  const { stats, meta } = await getStats()
  const strip = stats.filter((s) => s.in_strip).map((s) => ({ label: s.label, value: s.value }))
  return NextResponse.json({ strip, asOf: meta.asOf }, { headers: { ...CORS, 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } })
}
export function OPTIONS() { return new NextResponse(null, { status: 204, headers: CORS }) }
