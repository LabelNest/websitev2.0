import { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import CareersClient from './CareersClient'
import { getOpenRoles } from '@/lib/openRoles'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/careers', {
    title: "Careers at LabelNest",
    description: 'Open roles at LabelNest: data analysts, engineers, sales and BD across NestLens, NestHR and managed services. We hire for potential, not the right degree.',
  })
}

export default async function CareersPage() {
  return <CareersClient roles={await getOpenRoles()} />
}
