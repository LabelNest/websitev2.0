import { getStats } from '@/lib/stats'
import StatsStrip from '@/components/StatsStrip'

export default async function StatsStripServer() {
  const { stats } = await getStats()
  return <StatsStrip items={stats.filter((s) => s.in_strip).map((s) => ({ label: s.label, value: s.value }))} />
}
