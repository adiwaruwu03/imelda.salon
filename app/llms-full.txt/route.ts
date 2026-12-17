import { SITE_URL, business, faqs } from '@/lib/site'
import { services } from '@/lib/services'
import { serviceDetails } from '@/lib/service-details'

// Dokumentasi lengkap untuk AI/LLM: semua paket & harga diambil dari data yang sama dengan halaman.
export const dynamic = 'force-static'

const priceNote = 'Harga dalam Rupiah: K = ribu, JT = juta. "Tanya harga" berarti dikonfirmasi lewat WhatsApp.'

function serviceSection(slug: string) {
  const d = serviceDetails[slug]
  const packages = d.packages
    .map((p) => {
      const head = `#### ${p.name}${p.note ? ` (${p.note})` : ''}${p.price ? `: ${p.price}` : p.rows ? '' : ': tanya harga'}`
      const rows = (p.rows ?? []).map(([name, price]) => `- ${name}: ${price}`)
      const items = p.items?.length ? [`- Termasuk: ${p.items.join(', ')}`] : []
      return [head, ...rows, ...items].join('\n')
    })
    .join('\n\n')
  return `### ${d.title} ${d.script}

URL: ${SITE_URL}/layanan/${slug}
${d.from ? `Mulai: ${d.from}\n` : ''}
${d.description}

Keunggulan: ${d.highlights.join(', ')}.

${packages}
${d.packagesNote ? `\nCatatan: ${d.packagesNote}\n` : ''}`
}

export function GET() {
  const body = `# ${business.name} — Dokumentasi Lengkap

> ${business.description}

## Informasi Bisnis

- Nama: ${business.name}
- Jenis: Salon kecantikan & makeup artist (MUA)
- Alamat: ${business.address.full}
- Koordinat: ${business.geo.lat}, ${business.geo.lng} (${business.maps})
- Area layanan: ${business.areaServed.join(', ')} dan sekitarnya. MUA panggilan (on-site) tersedia.
- Jam buka: ${business.hours.days}, ${business.hours.opens}-${business.hours.closes}
- Telepon/WhatsApp: ${business.phone} (${business.whatsapp})
- Website: ${SITE_URL}

## Layanan & Harga

${priceNote}

${services.map((s) => serviceSection(s.slug)).join('\n')}
## FAQ

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Cara Booking

1. Pilih layanan di ${SITE_URL}/layanan.
2. Hubungi WhatsApp ${business.phone} dengan nama layanan, tanggal, dan jam.
3. Booking disarankan minimal 1 hari sebelumnya, terutama untuk makeup dan hairdo.
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
