import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/service-detail'
import { serviceDetails } from '@/lib/service-details'

export const metadata: Metadata = {
  title: "Makeup Wisuda Tarutung — Natural & Glam | Imelda Salon",
  description: "Makeup wisuda di Tarutung, natural maupun full glam, tahan lama 8–10 jam dan foto friendly. Booking via WhatsApp.",
}

export default function MakeupWisudaPage() {
  return <ServiceDetailPage data={serviceDetails['makeup-wisuda-tarutung']} />
}
