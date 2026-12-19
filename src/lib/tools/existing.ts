import { FOUNDER_TOOLS, toolHref } from '@/lib/founderTools'
import { ORBIT_FORM_BUILDER_URL } from '@/lib/resources'
import type { AudienceId } from './types'

/** The tools that already live on Ascent and Orbit. Their URLs stay as they are; the hub only links to them. */
export function founderToolCards(a: AudienceId): Array<{ title: string; note: string; href: string }> {
  if (a === 'founders') {
    return (Object.keys(FOUNDER_TOOLS) as Array<keyof typeof FOUNDER_TOOLS>).map((k) => ({
      title: FOUNDER_TOOLS[k].anchor.replace(/^./, (c) => c.toUpperCase()),
      note: FOUNDER_TOOLS[k].blurb,
      href: toolHref(k, 'tools-hub'),
    }))
  }
  if (a === 'incubators') return [{ title: 'Incubator application form builder', note: 'Build your application form in minutes. Lives on Orbit.', href: ORBIT_FORM_BUILDER_URL }]
  return []
}
