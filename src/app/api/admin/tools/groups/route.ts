import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { getAdminFromCookies } from '@/lib/auth'

// LabelNest team only: approve a group held in review, or close a group. A form post from /admin/tools, so it redirects back there.
export async function POST(req: NextRequest) {
  const admin = await getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const form = await req.formData()
  const id = String(form.get('id') ?? '')
  const action = String(form.get('action') ?? '')
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: 'Bad id' }, { status: 400 })
  if (action === 'approve') await sql`UPDATE website_tool_groups SET status = 'active' WHERE id = ${id} AND status = 'review'`
  else if (action === 'close') await sql`UPDATE website_tool_groups SET status = 'closed' WHERE id = ${id}`
  else return NextResponse.json({ error: 'Bad action' }, { status: 400 })
  return NextResponse.redirect(new URL('/admin/tools?tab=groups', req.url), 303)
}
