import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { GROUP_TYPES, TOOL_BY_ID } from '@/lib/tools/configs'
import { EXTERNAL_TOOLS } from '@/lib/tools/external'
import { allow, cleanEmail, clip, groupCode, humanOk, ipHash, isPersonalMail, readUtm, recordEvent, sha256, SITE, token } from '@/lib/tools/server'
import { emailVerify, sendMail } from '@/lib/tools/mail'

// Creates a group and emails a one-time verification link. Nothing is live until that link is opened.
// Who creates it is recorded: name, role, organisation, website, place, work email, size, purpose, and trust flags (personal mail, domain
// matching the website, repeat creator). LabelNest sees all of this in the admin; respondents see only the sender's name and organisation.
export async function POST(req: NextRequest) {
  try {
    const b = (await req.json()) as Record<string, unknown>
    if (!(await humanOk(b, req))) return NextResponse.json({ error: 'Please try again.' }, { status: 400 })
    const email = cleanEmail(b.email)
    const name = clip(b.creatorName, 120), org = clip(b.org, 160), groupName = clip(b.groupName, 80)
    const type = typeof b.groupType === 'string' && (GROUP_TYPES as readonly string[]).includes(b.groupType) ? b.groupType : null
    const toolIds = Array.isArray(b.toolIds) ? b.toolIds.filter((x): x is string => typeof x === 'string' && (!!TOOL_BY_ID[x] || !!EXTERNAL_TOOLS[x])).slice(0, 8) : []
    if (!email || !name || !org || !groupName || !type || toolIds.length === 0) return NextResponse.json({ error: 'Please fill in the group name, type, at least one tool, your name, organisation and work email.' }, { status: 400 })
    if (b.noticeAccepted !== true) return NextResponse.json({ error: 'Please accept the privacy notice.' }, { status: 400 })

    const ih = ipHash(req)
    if (!(await allow(`group-ip:${ih}`, 3, 86400)) || !(await allow(`group-email:${email}`, 3, 86400))) {
      return NextResponse.json({ error: 'Too many groups from this address today. Please try again tomorrow.' }, { status: 429 })
    }

    const site = clip(b.site, 200)
    const siteHost = site.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0]
    const mailDomain = email.split('@')[1]
    const personal = isPersonalMail(email)
    const prior = (await sql`SELECT COUNT(*)::int AS n FROM website_tool_groups WHERE lower(creator_email) = ${email} AND verified_at IS NOT NULL`) as Array<{ n: number }>
    const flags = { personalMail: personal, domainMatchesSite: !!siteHost && (mailDomain === siteHost || mailDomain.endsWith('.' + siteHost) || siteHost.endsWith('.' + mailDomain)), repeatCreator: (prior[0]?.n ?? 0) > 0 }

    const code = groupCode(groupName)
    const vt = token()
    await sql`
      INSERT INTO website_tool_groups (code, name, group_type, tool_ids, purpose, creator_name, creator_role, creator_org, creator_email, creator_site, creator_location, creator_phone,
        expected_size, contact_consent, status, trust_flags, verify_token_hash, verify_expires_at, utm, ip_hash)
      VALUES (${code}, ${groupName}, ${type}, ${toolIds}, ${clip(b.purpose, 300)}, ${name}, ${clip(b.role, 120)}, ${org}, ${email}, ${site}, ${clip(b.location, 120)}, ${clip(b.phone, 30)},
        ${clip(b.expectedSize, 20)}, ${b.contactConsent === true}, 'pending', ${JSON.stringify(flags)}::jsonb, ${sha256(vt)}, ${new Date(Date.now() + 86400000).toISOString()},
        ${JSON.stringify(readUtm(b.utm))}::jsonb, ${ih})`
    const m = emailVerify(name, groupName, `${SITE}/api/tools/groups/verify?t=${vt}`)
    const sent = await sendMail(email, m.subject, m.html, m.text, { bcc: false })
    await recordEvent('group_created', null, code, readUtm(b.utm))
    return NextResponse.json({ ok: true, emailSent: sent })
  } catch (e) {
    console.error('[tools/groups]', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
