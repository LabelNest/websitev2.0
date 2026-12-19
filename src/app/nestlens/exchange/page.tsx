import { Metadata } from 'next'
import ProductDetail from '@/components/ProductDetail'
import PlanSection from '@/components/PlanSection'
import { pageMetadata } from '@/lib/seo'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/nestlens/exchange', {
    title: 'Exchange: data marketplace and research reports',
    description: 'Buy and sell structured datasets, research reports, alternative data and AI training data. Verified sellers, escrowed payment and quality scores.',
  })
}

export default function ExchangePage() {
  return (
    <ProductDetail
      id="exchange" name="Exchange" path="/nestlens/exchange" schemaType="SoftwareApplication"
      primary={{ label: 'Open Exchange', href: 'https://exchange.labelnest.in', external: true }}
      secondary={{ label: 'See pricing', href: '/nestlens/pricing#exchange' }}
    >
      <PlanSection module="exchange" />
    </ProductDetail>
  )
}
