import { useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { useContentStore } from '@/store/contentStore'
import { ProductCard } from '@/components/ProductCard'
import { CATEGORY_LABELS } from '@/lib/format'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Product } from '@/types'

const PAGE_SIZE = 12

export function CollectionPage() {
  const { slug = 'all' } = useParams()
  const [params, setParams] = useSearchParams()
  const products = useContentStore((s) => s.content?.products) || []
  const [drawer, setDrawer] = useState(false)
  const [visible, setVisible] = useState(PAGE_SIZE)

  const title = CATEGORY_LABELS[slug] || 'Shop'
  usePageMeta(`${title} | OurFootwear`, `Shop ${title.toLowerCase()} online across Pakistan.`)

  const sizeF = params.get('size') || ''
  const colorF = params.get('color') || ''
  const minP = Number(params.get('min') || 0)
  const maxP = Number(params.get('max') || 10000)
  const avail = params.get('avail') || 'all'
  const sort = params.get('sort') || 'newest'

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all' || value === '0') next.delete(key)
    else next.set(key, value)
    setParams(next)
    setVisible(PAGE_SIZE)
  }

  const allColors = useMemo(() => {
    const map = new Map<string, string>()
    products.forEach((p) => p.colors.forEach((c) => map.set(c.name, c.hex)))
    return [...map.entries()]
  }, [products])

  const allSizes = useMemo(() => {
    const set = new Set<number>()
    products.forEach((p) => p.sizes.forEach((s) => set.add(s)))
    return [...set].sort((a, b) => a - b)
  }, [products])

  const filtered = useMemo(() => {
    let list: Product[] = products.filter((p) => !p.hidden)
    if (slug === 'new-arrivals') list = list.filter((p) => p.tags.includes('new'))
    else if (slug !== 'all') list = list.filter((p) => p.category === slug)

    if (sizeF) list = list.filter((p) => p.sizes.includes(Number(sizeF)))
    if (colorF) list = list.filter((p) => p.colors.some((c) => c.name === colorF))
    list = list.filter((p) => p.price >= minP && p.price <= maxP)
    if (avail === 'in') list = list.filter((p) => !p.soldOut)
    if (avail === 'out') list = list.filter((p) => p.soldOut)

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    else list = [...list].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))

    return list
  }, [products, slug, sizeF, colorF, minP, maxP, avail, sort])

  const Filters = (
    <div className="space-y-6 text-sm">
      <div>
        <h3 className="mb-2 font-semibold">Size (EU)</h3>
        <div className="flex flex-wrap gap-1.5">
          {allSizes.map((s) => (
            <button
              key={s}
              type="button"
              className={`flex h-10 min-w-10 items-center justify-center border text-xs ${sizeF === String(s) ? 'border-wine bg-wine text-ivory' : 'border-sand'}`}
              onClick={() => setFilter('size', sizeF === String(s) ? '' : String(s))}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-2 font-semibold">Colour</h3>
        <div className="flex flex-wrap gap-2">
          {allColors.map(([name, hex]) => (
            <button
              key={name}
              type="button"
              title={name}
              aria-label={name}
              className={`h-8 w-8 rounded-full border-2 ${colorF === name ? 'border-wine' : 'border-transparent'}`}
              style={{ backgroundColor: hex }}
              onClick={() => setFilter('color', colorF === name ? '' : name)}
            />
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-2 font-semibold">Price</h3>
        <div className="flex gap-2">
          <input
            type="number"
            aria-label="Min price"
            className="h-11 w-full border border-sand bg-ivory px-2"
            value={minP || ''}
            placeholder="Min"
            onChange={(e) => setFilter('min', e.target.value)}
          />
          <input
            type="number"
            aria-label="Max price"
            className="h-11 w-full border border-sand bg-ivory px-2"
            value={maxP === 10000 ? '' : maxP}
            placeholder="Max"
            onChange={(e) => setFilter('max', e.target.value || '10000')}
          />
        </div>
      </div>
      <div>
        <h3 className="mb-2 font-semibold">Availability</h3>
        <select
          className="h-11 w-full border border-sand bg-ivory px-2"
          value={avail}
          onChange={(e) => setFilter('avail', e.target.value)}
        >
          <option value="all">All</option>
          <option value="in">In stock</option>
          <option value="out">Sold out</option>
        </select>
      </div>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-3 py-6 sm:px-4 lg:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-espresso/60">{filtered.length} products</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-11 items-center gap-2 border border-sand px-3 text-sm lg:hidden"
            onClick={() => setDrawer(true)}
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
          <select
            className="h-11 border border-sand bg-ivory px-2 text-sm"
            value={sort}
            aria-label="Sort"
            onChange={(e) => setFilter('sort', e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        <aside className="hidden w-56 shrink-0 lg:block">{Filters}</aside>
        <div className="min-w-0 flex-1">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5">
            {filtered.slice(0, visible).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="py-16 text-center text-sm text-espresso/60">No products match these filters.</p>
          )}
          {visible < filtered.length && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                className="h-12 border border-espresso px-8 text-sm font-medium hover:bg-espresso hover:text-ivory"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
              >
                Load more
              </button>
            </div>
          )}
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button type="button" className="absolute inset-0 bg-espresso/40" aria-label="Close filters" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 left-0 w-[min(90vw,320px)] overflow-y-auto bg-ivory p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl">Filters</h2>
              <button type="button" className="flex h-11 w-11 items-center justify-center" aria-label="Close" onClick={() => setDrawer(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            {Filters}
            <button type="button" className="mt-6 h-12 w-full bg-wine text-ivory" onClick={() => setDrawer(false)}>
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
