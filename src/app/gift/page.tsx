import { Metadata } from 'next'
import GiftClient from './GiftClient'

// noindex: a campaign link shared by post and message, not a page to rank.
export const metadata: Metadata = {
  title: 'Your year-end gift',
  description: 'A year-end gift for founders from LabelNest. Open it to see what you got.',
  robots: { index: false, follow: false },
}

export default function GiftPage() {
  return <GiftClient />
}
