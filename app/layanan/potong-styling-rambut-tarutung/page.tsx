import type { Metadata } from 'next'
import { ServiceDetailPage } from '@/components/service-detail'
import { serviceDetails } from '@/lib/service-details'

export const metadata: Metadata = {
  title: "Potong & Styling Rambut Tarutung — Smoothing, Coloring, Creambath | Imelda Salon",
  description: "Salon rambut di Tarutung: potong & styling, smoothing/rebonding, coloring, ombre, dan creambath. Mulai 15K.",
}

export default function PotongRambutPage() {
  return <ServiceDetailPage data={serviceDetails['potong-styling-rambut-tarutung']} />
}
