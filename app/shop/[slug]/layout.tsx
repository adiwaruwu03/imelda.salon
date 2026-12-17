import type { Metadata } from 'next'
import { supabase } from '@/lib/supabase'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { data: product } = await supabase.from('products').select('name, description').eq('slug', slug).maybeSingle()
  if (!product) return { title: 'Produk | Shop Imelda Salon Tarutung' }
  return {
    title: `${product.name} | Shop Imelda Salon Tarutung`,
    description: String(product.description ?? '').slice(0, 155),
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
