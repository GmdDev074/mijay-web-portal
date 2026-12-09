import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import type { Product } from '@/types'
import { discountPercent, formatPKR } from '@/lib/format'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCartStore } from '@/store/cartStore'
import { useContentStore } from '@/store/contentStore'
import { useUiStore } from '@/store/uiStore'

export function ProductCard({ product }: { product: Product }) {
  const [colorIdx, setColorIdx] = useState(0)
  const [hover, setHover] = useState(false)
  const [sizePick, setSizePick] = useState(false)
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const toggleWish = useWishlistStore((s) => s.toggle)
  const wished = useWishlistStore((s) => s.has(product.id))
  const add = useCartStore((s) => s.add)
  const showToast = useUiStore((s) => s.showToast)

  const color = product.colors[colorIdx] || product.colors[0]
  const img1 = getImageSrc(color.images[0])
  const img2 = getImageSrc(color.images[1] || color.images[0])
  const disc = discountPercent(product.price, product.oldPrice)

  const quickAdd = (size: number) => {
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: color.images[0],
      color: color.name,
      size,
    })
    setSizePick(false)
    showToast('Added to bag')
  }

  return (
    <article className="group relative flex flex-col">
      <div
        className="relative aspect-[3/4] overflow-hidden bg-[#efe6d9]"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => {
          setHover(false)
          setSizePick(false)
        }}
      >
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={hover ? img2 : img1}
            alt={product.name}
            loading="lazy"
            className={`img-zoom ${product.soldOut ? 'opacity-45 grayscale-[30%]' : ''}`}
          />
        </Link>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

        {disc != null && (
          <span className="absolute left-3 top-3 bg-wine px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-ivory uppercase">
            −{disc}%
          </span>
        )}

        {product.soldOut && (
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-espresso/85 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase">
            Sold out
          </span>
        )}

        <button
          type="button"
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center bg-ivory/90 text-espresso shadow-sm backdrop-blur-sm transition hover:text-wine"
          onClick={() => toggleWish(product.id)}
        >
          <Heart className={`h-[18px] w-[18px] ${wished ? 'fill-wine text-wine' : ''}`} />
        </button>

        {!product.soldOut && (
          <div className="absolute inset-x-0 bottom-0 p-2.5 translate-y-1 opacity-100 transition duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            {!sizePick ? (
              <button
                type="button"
                className="w-full bg-espresso/92 py-3 text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase backdrop-blur-sm"
                onClick={() => setSizePick(true)}
              >
                Quick add
              </button>
            ) : (
              <div className="flex flex-wrap justify-center gap-1.5 bg-ivory/95 p-2.5 backdrop-blur-sm">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="flex h-10 min-w-10 items-center justify-center border border-sand text-xs transition hover:border-wine hover:bg-wine hover:text-ivory"
                    onClick={() => quickAdd(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-3.5 flex flex-1 flex-col gap-1.5 px-0.5">
        <Link
          to={`/product/${product.slug}`}
          className="font-display text-[1.05rem] leading-snug tracking-tight transition hover:text-wine"
        >
          {product.name}
        </Link>
        <div className="flex flex-wrap items-baseline gap-2 text-sm">
          <span className={`font-semibold tabular-nums ${product.oldPrice ? 'text-wine' : 'text-espresso'}`}>
            {formatPKR(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-espresso/40 line-through tabular-nums">
              {formatPKR(product.oldPrice)}
            </span>
          )}
        </div>
        <span className="text-[10px] font-medium tracking-[0.12em] text-sage uppercase">
          First check, then pay
        </span>
        <div className="mt-1.5 flex gap-2">
          {product.colors.map((c, i) => (
            <button
              key={c.name}
              type="button"
              aria-label={c.name}
              title={c.name}
              className={`h-4 w-4 rounded-full border transition ${
                colorIdx === i ? 'border-espresso ring-1 ring-espresso/30 ring-offset-1 ring-offset-ivory' : 'border-sand'
              }`}
              style={{ backgroundColor: c.hex }}
              onClick={() => setColorIdx(i)}
            />
          ))}
        </div>
      </div>
    </article>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-sand/70" />
      <div className="mt-3 h-4 w-3/4 bg-sand/70" />
      <div className="mt-2 h-4 w-1/2 bg-sand/50" />
    </div>
  )
}
