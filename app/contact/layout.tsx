import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kontak & Lokasi Imelda Salon Garoga, Tarutung',
  description:
    'Alamat Imelda Salon: Hutagurgur, Aek Tangga, Kec. Garoga, Tapanuli Utara. Buka Senin - Sabtu 09:00 - 18:00. WhatsApp 0822-8531-0686.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
