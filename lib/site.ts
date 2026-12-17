// Satu sumber data bisnis untuk metadata, sitemap, robots, JSON-LD, dan llms.txt.
export const SITE_URL = 'https://www.imeldasalon.com'

export const business = {
  name: 'Imelda Salon',
  description:
    'Salon kecantikan di Garoga, Tarutung, Tapanuli Utara: MUA pengantin & adat Batak, makeup wisuda, hairdo, potong & styling rambut, dan nail art.',
  phone: '+6282285310686',
  whatsapp: 'https://wa.me/6282285310686',
  address: {
    street: 'Hutagurgur, Aek Tangga',
    locality: 'Garoga',
    region: 'Sumatera Utara',
    postalCode: '22473',
    full: 'Hutagurgur, Aek Tangga, Kec. Garoga, Kabupaten Tapanuli Utara, Sumatera Utara 22473',
  },
  geo: { lat: 2.0216771, lng: 99.3032901 },
  maps: 'https://www.google.com/maps?q=2.0216771,99.3032901',
  hours: { days: 'Senin - Sabtu', opens: '09:00', closes: '18:00' },
  areaServed: ['Tarutung', 'Garoga', 'Tapanuli Utara'],
}

export const blogPosts = [
  { slug: 'harga-mua-tarutung', title: 'Harga MUA Pengantin Tarutung Terbaru 2026' },
  { slug: 'tips-hairdo-pengantin', title: 'Tips Hairdo Pengantin Agar Tahan Seharian' },
  { slug: 'inspirasi-makeup-wisuda', title: 'Inspirasi Makeup Wisuda Natural & Elegan' },
  { slug: 'model-rambut-trend-2026', title: 'Model Rambut Wanita Trend 2026' },
]

// FAQ dipakai komponen <FAQ /> dan llms-full.txt.
export const faqs = [
  {
    q: "Apakah perlu booking sebelum datang?",
    a: "Sangat disarankan untuk melakukan booking minimal 1 hari sebelumnya agar kami bisa memastikan ketersediaan waktu untuk Anda, terutama untuk layanan Makeup dan Hairdo."
  },
  {
    q: "Layanan apa saja yang tersedia di Imelda Salon?",
    a: "Kami menyediakan berbagai layanan mulai dari potong rambut, styling, pewarnaan, creambath, facial, nail art, hingga MUA profesional untuk pengantin dan wisuda."
  },
  {
    q: "Apakah menerima MUA panggilan?",
    a: "Ya, kami menerima layanan MUA panggilan (on-site) untuk area Tarutung dan sekitarnya. Silakan hubungi kami melalui WhatsApp untuk detail biaya transport."
  },
  {
    q: "Produk apa yang digunakan untuk perawatan rambut?",
    a: "Kami hanya menggunakan produk berkualitas tinggi yang sudah terpercaya dan aman untuk kesehatan rambut serta kulit kepala Anda."
  }
]
