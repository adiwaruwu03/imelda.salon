import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/service-detail'
import { serviceDetails } from '@/lib/service-details'

export const metadata: Metadata = {
  title: "MUA Pengantin Tarutung — Makeup Pengantin & Adat Batak | Imelda Salon",
  description: "Jasa makeup artist pengantin di Tarutung: makeup lamaran, pengantin, dan adat Batak yang elegan dan tahan lama. Mulai 500K. Booking via WhatsApp.",
}

export default function MuaPengantinPage() {
  return <ServiceDetailPage data={serviceDetails['mua-pengantin-tarutung']} />
}
