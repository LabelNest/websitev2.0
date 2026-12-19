'use client'
import Link from 'next/link'
import { track } from './track'

export default function StartButton({ toolId, label = 'Start the test' }: { toolId: string; label?: string }) {
  return (
    <div className="tl-row">
      <Link href={`/tools/${toolId}/test`} className="ln-btn" onClick={() => track('tool_started', { toolId })}>{label}</Link>
      <span className="ln-small">No sign-up. You see your result first.</span>
    </div>
  )
}
