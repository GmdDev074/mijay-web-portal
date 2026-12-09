import { Link } from 'react-router-dom'
import { useWishlistStore } from '@/store/wishlistStore'
import { useContentStore } from '@/store/contentStore'
import { ProductCard } from '@/components/ProductCard'
import { usePageMeta } from '@/hooks/usePageMeta'

export function WishlistPage() {
  usePageMeta('Wishlist | OurFootwear', 'Your saved OurFootwear styles.')
  const ids = useWishlistStore((s) => s.ids)
  const products = useContentStore((s) => s.content?.products) || []
  const list = products.filter((p) => ids.includes(p.id) && !p.hidden)

  return (
    <div className="mx-auto max-w-7xl px-3 py-8 sm:px-4 lg:px-6">
      <h1 className="font-display text-3xl">Wishlist</h1>
      <p className="mt-1 text-sm text-espresso/60">{list.length} saved</p>
      {list.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-espresso/60">No saved styles yet.</p>
          <Link to="/collection/all" className="mt-4 inline-flex h-12 items-center bg-wine px-6 text-ivory">
            Browse shop
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
