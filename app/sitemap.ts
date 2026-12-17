import type { MetadataRoute } from 'next'
import { SITE_URL, blogPosts } from '@/lib/site'
import { services } from '@/lib/services'
import { supabase } from '@/lib/supabase'

// Dibangun ulang tiap jam supaya produk baru di Supabase ikut masuk.
export const revalidate = 3600

type Freq = MetadataRoute.Sitemap[number]['changeFrequency']
const entry = (path: string, priority: number, changeFrequency: Freq = 'monthly') => ({
  url: `${SITE_URL}${path}`,
  lastModified: new Date(),
  changeFrequency,
  priority,
})

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Kalau Supabase gagal, data = null dan sitemap tetap terbit tanpa produk dinamis.
  const { data: products } = await supabase.from('products').select('slug')
  const productSlugs = new Set(['loreal-hair-oil', ...(products ?? []).map((p) => p.slug as string).filter(Boolean)])

  return [
    entry('', 1, 'weekly'),
    entry('/layanan', 0.9, 'weekly'),
    ...services.map((s) => entry(`/layanan/${s.slug}`, 0.9)),
    entry('/booking', 0.7),
    entry('/contact', 0.7),
    entry('/blog', 0.8, 'weekly'),
    ...blogPosts.map((p) => entry(`/blog/${p.slug}`, 0.7)),
    entry('/shop', 0.6, 'weekly'),
    ...[...productSlugs].map((slug) => entry(`/shop/${slug}`, 0.5)),
  ]
}
