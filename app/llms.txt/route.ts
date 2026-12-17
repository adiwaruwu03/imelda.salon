import { SITE_URL, business, blogPosts } from '@/lib/site'
import { services } from '@/lib/services'

// Indeks ringkas untuk AI/LLM crawler (format https://llmstxt.org).
export const dynamic = 'force-static'

export function GET() {
  const body = `# ${business.name}

> ${business.description} Alamat: ${business.address.full}. Buka ${business.hours.days} ${business.hours.opens}-${business.hours.closes}. Booking via WhatsApp ${business.phone}.

## Layanan

${services.map((s) => `- [${s.title} ${s.script}](${SITE_URL}/layanan/${s.slug}): ${s.description}${s.from ? ` Mulai ${s.from}.` : ''}`).join('\n')}

## Info

- [Semua layanan & price list](${SITE_URL}/layanan)
- [Booking](${SITE_URL}/booking)
- [Kontak & lokasi](${SITE_URL}/contact): ${business.maps}

## Blog

${blogPosts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})`).join('\n')}

## Optional

- [Dokumentasi lengkap: harga semua paket & FAQ](${SITE_URL}/llms-full.txt)
- [Shop produk perawatan](${SITE_URL}/shop)
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
