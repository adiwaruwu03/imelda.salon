import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Booking Salon & MUA Tarutung | Imelda Salon',
  description:
    'Booking jadwal makeup, hairdo, perawatan rambut, atau nail art di Imelda Salon Tarutung. Pilih layanan dan tanggal, konfirmasi lewat WhatsApp.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
