import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/service-detail'
import { serviceDetails } from '@/lib/service-details'

export const metadata: Metadata = {
  title: "Hairdo Wedding Tarutung — Jasa Hairdo Pengantin Terbaik",
  description: "Layanan hairdo wedding di Tarutung untuk pengantin, bridesmaid, dan pesta. Hasil elegan & tahan lama. Mulai 200K.",
}

export default function HairdoWeddingPage() {
  return <ServiceDetailPage data={serviceDetails['hairdo-wedding-tarutung']} />
}
