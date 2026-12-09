import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Heart, Minus, Plus, X, ZoomIn } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import { useContentStore } from '@/store/contentStore'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useUiStore } from '@/store/uiStore'
import { formatPKR, discountPercent, whatsappUrl } from '@/lib/format'
import { ProductCard } from '@/components/ProductCard'
import { usePageMeta } from '@/hooks/usePageMeta'

export function ProductPage() {
  const { slug } = useParams()
  const content = useContentStore((s) => s.content)!
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const product = content.products.find((p) => p.slug === slug && !p.hidden)
  const [colorIdx, setColorIdx] = useState(0)
  const [size, setSize] = useState<number | null>(null)
  const [qty, setQty] = useState(1)
  const [guide, setGuide] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [emblaRef, embla] = useEmblaCarousel()
  const add = useCartStore((s) => s.add)
  const toggleWish = useWishlistStore((s) => s.toggle)
  const wished = useWishlistStore((s) => (product ? s.has(product.id) : false))
  const showToast = useUiStore((s) => s.showToast)
  const navigate = useNavigate()

  usePageMeta(
    product ? `${product.name} | OurFootwear` : 'Product | OurFootwear',
    product?.description.slice(0, 150) || 'Shop women\'s footwear',
  )

  const related = useMemo(() => {
    if (!product) return []
    return content.products
      .filter((p) => !p.hidden && p.id !== product.id && p.category === product.category)
      .slice(0, 4)
  }, [content.products, product])

  if (!product) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="font-display text-2xl">Product not found</p>
        <Link to="/collection/all" className="mt-4 inline-block text-wine underline">Back to shop</Link>
      </div>
    )
  }

  const color = product.colors[colorIdx] || product.colors[0]
  const disc = discountPercent(product.price, product.oldPrice)
  const reviews = content.reviews.filter((r) => !r.hidden).slice(0, 3)

  const ensureSize = () => {
    if (!size) {
      showToast('Please select a size', 'error')
      return false
    }
    return true
  }

  const cartPayload = () => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: color.images[0],
    color: color.name,
    size: size!,
  })

  const addToCart = () => {
    if (!ensureSize() || product.soldOut) return
    add(cartPayload(), qty)
    showToast('Added to bag')
  }

  const buyNow = () => {
    if (!ensureSize() || product.soldOut) return
    add(cartPayload(), qty)
    navigate('/checkout')
  }

  const waOrder = () => {
    if (!ensureSize()) return
    const msg = `Hi OurFootwear! I'd like to order:\n• ${product.name}\n• Colour: ${color.name}\n• Size: EU ${size}\n• Qty: ${qty}\n• Price: ${formatPKR(product.price * qty)}`
    window.open(whatsappUrl(content.settings.whatsapp, msg), '_blank')
  }

  return (
    <div className="mx-auto max-w-7xl px-3 py-6 sm:px-4 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="relative overflow-hidden bg-sand" ref={emblaRef}>
            <div className="flex">
              {color.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  className="relative min-w-0 flex-[0_0_100%] aspect-[4/5]"
                  onClick={() => setZoom(true)}
                >
                  <img src={getImageSrc(img)} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
                  <ZoomIn className="absolute bottom-3 right-3 h-5 w-5 text-ivory drop-shadow" />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 flex gap-2">
            {color.images.map((img, i) => (
              <button
                key={img}
                type="button"
                className="h-16 w-14 overflow-hidden border border-sand"
                onClick={() => embla?.scrollTo(i)}
              >
                <img src={getImageSrc(img)} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="font-display text-3xl md:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-baseline gap-3">
            <span className={`text-xl font-semibold ${product.oldPrice ? 'text-wine' : ''}`}>
              {formatPKR(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-espresso/50 line-through">{formatPKR(product.oldPrice)}</span>
            )}
            {disc && <span className="bg-wine px-2 py-0.5 text-xs text-ivory">-{disc}%</span>}
          </div>
          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-sage">
            First Check, Then Pay
          </p>
          <p className="mt-4 text-sm leading-relaxed text-espresso/80">{product.description}</p>

          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold">Colour: {color.name}</p>
            <div className="flex gap-2">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  className={`h-10 w-10 rounded-full border-2 ${colorIdx === i ? 'border-wine' : 'border-sand'}`}
                  style={{ backgroundColor: c.hex }}
                  onClick={() => setColorIdx(i)}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold">Size (EU)</p>
              <button type="button" className="text-xs text-wine underline" onClick={() => setGuide(true)}>
                Size guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={product.soldOut}
                  className={`flex h-11 min-w-11 items-center justify-center border text-sm ${size === s ? 'border-wine bg-wine text-ivory' : 'border-sand'}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-espresso/60">
              {product.soldOut ? 'Sold out' : 'In stock — ships across Pakistan'}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center border border-sand">
              <button type="button" className="flex h-12 w-11 items-center justify-center" aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button type="button" className="flex h-12 w-11 items-center justify-center" aria-label="Increase" onClick={() => setQty((q) => q + 1)}>
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              className="flex h-12 w-12 items-center justify-center border border-sand"
              aria-label="Wishlist"
              onClick={() => toggleWish(product.id)}
            >
              <Heart className={`h-5 w-5 ${wished ? 'fill-wine text-wine' : ''}`} />
            </button>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              disabled={product.soldOut}
              className="h-12 bg-wine text-sm font-medium text-ivory hover:bg-wine-dark disabled:opacity-40"
              onClick={addToCart}
            >
              Add to Cart
            </button>
            <button
              type="button"
              disabled={product.soldOut}
              className="h-12 border border-espresso text-sm font-medium disabled:opacity-40"
              onClick={buyNow}
            >
              Buy Now
            </button>
          </div>
          <button
            type="button"
            className="mt-2 h-12 w-full bg-sage text-sm font-medium text-ivory"
            onClick={waOrder}
          >
            Order on WhatsApp
          </button>

          <div className="mt-8 space-y-3 border-t border-sand pt-6 text-sm text-espresso/80">
            <p><strong>Delivery:</strong> Nationwide Pakistan. Free above {formatPKR(content.settings.freeDeliveryAmount)}.</p>
            <p><strong>Exchange:</strong> Easy 14-day exchange on unused pairs.</p>
            <p><strong>Payment:</strong> Cash on Delivery — check before you pay.</p>
          </div>
        </div>
      </div>

      {reviews.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl">Reviews</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {reviews.map((r) => (
              <div key={r.id} className="border border-sand p-4 text-sm">
                <p className="font-medium">{r.name}</p>
                <p className="mt-2 text-espresso/80">“{r.text}”</p>
                {r.sample && <span className="mt-2 inline-block text-[10px] uppercase text-espresso/50">Sample</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl">You may also like</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {guide && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-espresso/50 p-0 sm:items-center sm:p-4">
          <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto bg-ivory p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xl">Size guide</h3>
              <button type="button" className="flex h-11 w-11 items-center justify-center" aria-label="Close" onClick={() => setGuide(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-sand">
                  <th className="py-2">EU</th><th>UK</th><th>US</th><th>cm</th>
                </tr>
              </thead>
              <tbody>
                {content.sizeGuide.rows.map((r) => (
                  <tr key={r.eu} className="border-b border-sand/60">
                    <td className="py-2">{r.eu}</td><td>{r.uk}</td><td>{r.us}</td><td>{r.cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-espresso/70">{content.sizeGuide.howToMeasure}</p>
            <Link to="/size-guide" className="mt-3 inline-block text-sm text-wine underline" onClick={() => setGuide(false)}>
              Full size guide
            </Link>
          </div>
        </div>
      )}

      {zoom && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/90 p-4" onClick={() => setZoom(false)}>
          <img src={getImageSrc(color.images[0])} alt={product.name} className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </div>
  )
}
