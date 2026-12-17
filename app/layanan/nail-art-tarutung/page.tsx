import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/service-detail'
import { serviceDetails } from '@/lib/service-details'

export const metadata: Metadata = {
  title: "Nail Art Tarutung — Kuku Asli & Extension | Imelda Salon",
  description: "Nail art di Tarutung untuk tangan dan kaki: polos, cat eye, motif, dan soft gel extension. Mulai 40K.",
}

export default function NailArtTarutungPage() {
  return <ServiceDetailPage data={serviceDetails['nail-art-tarutung']} />
}
