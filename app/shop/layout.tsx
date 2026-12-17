import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop Produk Perawatan Rambut & Kecantikan | Imelda Salon Tarutung',
  description:
    'Belanja produk perawatan rambut dan kecantikan pilihan Imelda Salon Tarutung. Pesan langsung lewat WhatsApp.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
