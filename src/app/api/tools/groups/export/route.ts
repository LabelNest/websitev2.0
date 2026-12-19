import { NextRequest, NextResponse } from 'next/server'
import { getGroupByDashToken, groupDashboardData } from '@/lib/tools/group'

// CSV of the aggregates and the consenting respondents' list. Never an individual's answers. Nothing is exported below 3 responses.
const cell = (v: string | number) => {
  let s = String(v)
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return `"${s.replace(/"/g, '""')}"`
}
export async function GET(req: NextRequest) {
  const d = req.nextUrl.searchParams.get('d') ?? ''
  const tool = req.nextUrl.searchParams.get('tool') ?? ''
  const g = await getGroupByDashToken(d)
  if (!g) return new NextResponse('Not found', { status: 404 })
  const data = await groupDashboardData(g, tool)
  if (data.locked) return new NextResponse('Results appear once 3 people have responded.', { status: 403 })
  const lines: string[] = []
  lines.push(['Group', g.name].map(cell).join(','))
  lines.push(['Tool', data.tool.title].map(cell).join(','))
  lines.push(['Responses', data.count].map(cell).join(','))
  lines.push(['Average score', data.average, 'of', data.tool.max].map(cell).join(','))
  lines.push('')
  lines.push(['Area', 'Average score', 'Maximum', 'Times in top-3 gaps'].map(cell).join(','))
  for (const a of data.areas) lines.push([a.name, a.average, a.max, a.gapCount].map(cell).join(','))
  lines.push('')
  lines.push(['Name', 'Organisation', 'Total score', 'Band'].map(cell).join(','))
  for (const r of data.named) lines.push([r.name, r.org, r.total, r.band].map(cell).join(','))
  lines.push(['Anonymous', '', `${data.anonymous} people counted in the totals`, ''].map(cell).join(','))
  return new NextResponse(lines.join('\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="${g.code}.csv"`, 'cache-control': 'no-store' } })
}
