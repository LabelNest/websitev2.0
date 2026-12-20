import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getGroupByCode } from '@/lib/tools/group'
import { TOOL_BY_ID } from '@/lib/tools/configs'
import { EXTERNAL_TOOLS } from '@/lib/tools/external'
import { questionCount } from '@/lib/tools/engine'
import JoinClient from '@/components/tools/JoinClient'
import ToolsStyle from '@/components/tools/ToolsStyle'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'You were invited to take a test', robots: { index: false, follow: false } }

type Props = { params: Promise<{ code: string }> }

// The respondent link. It can only start a test: it never shows results, and the code ends in a random suffix so it cannot be guessed.
export default async function GroupLanding({ params }: Props) {
  const { code } = await params
  const g = /^[a-z0-9-]{4,60}$/.test(code) ? await getGroupByCode(code) : null
  if (!g) notFound()
  const live = g.status === 'active'
  return (
    <div className="tlx">
      <ToolsStyle />
      <Nav />
      <main className="ln-page"><section className="ln-sec" style={{ paddingTop: 48 }}><div className="ln-wrap" style={{ maxWidth: 680 }}>
        {!live || !g ? (
          <div className="tl-card"><h1 className="ln-h2" style={{ fontSize: 34 }}>This link is not active</h1><p>{g && g.status === 'review' ? 'This group is waiting for a short review and will open soon. Please try again later.' : 'The group may have closed, or the link may be mistyped. Ask the person who sent it for a fresh link.'}</p></div>
        ) : (
          <JoinClient
            code={g.code}
            groupName={g.name}
            sender={{ name: g.creator_name, role: g.creator_role, org: g.creator_org }}
            purpose={g.purpose}
            tools={g.tool_ids.filter((id) => TOOL_BY_ID[id] || EXTERNAL_TOOLS[id]).map((id) => EXTERNAL_TOOLS[id] ? { id, title: EXTERNAL_TOOLS[id].title, hook: EXTERNAL_TOOLS[id].hook, questions: EXTERNAL_TOOLS[id].questions, href: `${EXTERNAL_TOOLS[id].url}?group=${encodeURIComponent(g.code)}` } : { id, title: TOOL_BY_ID[id].title, hook: TOOL_BY_ID[id].hook, questions: questionCount(TOOL_BY_ID[id]) })}
          />
        )}
      </div></section></main>
      <Footer />
    </div>
  )
}
