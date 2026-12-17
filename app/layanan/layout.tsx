import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Layanan & Harga Salon Tarutung — MUA, Hairdo, Nail Art | Imelda Salon',
  description:
    'Daftar layanan Imelda Salon di Garoga, Tarutung: MUA pengantin & adat Batak, makeup wisuda, hairdo, potong & styling rambut, dan nail art. Lengkap dengan price list.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
