import { Metadata } from 'next'
import ProductDetail from '@/components/ProductDetail'
import PlanSection from '@/components/PlanSection'
import { pageMetadata } from '@/lib/seo'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/nestlens/capital', {
    title: 'Ascent: startup readiness level and data room',
    description: 'Rate your startup from 0 to 9 in six readiness areas, verified by named experts, built from one structured data room, with a readiness score, investor views and deal flow. 30 days free.',
  })
}

export default function AscentPage() {
  return (
    <ProductDetail
      id="ascent" name="Ascent" path="/nestlens/capital" schemaType="SoftwareApplication"
      primary={{ label: 'Open Ascent', href: 'https://ascent.labelnest.in', external: true }}
      secondary={{ label: 'See pricing', href: '/nestlens/pricing#ascent' }}
    >
      <PlanSection module="ascent" />
    </ProductDetail>
  )
}
