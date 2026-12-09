import type { Product } from '@/types'
import { ProductCard } from '@/components/ProductCard'
import { SectionHeader } from '@/components/SectionHeader'

interface Props {
  title: string
  viewAllTo: string
  products: Product[]
  subtitle?: string
}

export function ProductRow({ title, viewAllTo, products, subtitle }: Props) {
  if (!products.length) return null
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title={title} subtitle={subtitle} viewAllTo={viewAllTo} />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
