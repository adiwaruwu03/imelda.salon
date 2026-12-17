import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "L'Oreal Professionnel Hair Oil | Shop Imelda Salon Tarutung",
  description:
    "Minyak rambut premium L'Oreal Professionnel: nutrisi dan kilau tanpa lepek. Tersedia di Imelda Salon Tarutung, pesan via WhatsApp.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
