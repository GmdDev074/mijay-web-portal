import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useContentStore } from '@/store/contentStore'
import { formatPKR } from '@/lib/format'
import { usePageMeta } from '@/hooks/usePageMeta'

export function CartPage() {
  usePageMeta('Your Bag | OurFootwear', 'Review your OurFootwear bag and checkout via WhatsApp COD.')
  const { items, updateQty, remove, subtotal } = useCartStore()
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const settings = useContentStore((s) => s.content!.settings)
  const total = subtotal()
  const delivery = total >= settings.freeDeliveryAmount ? 0 : settings.deliveryFee
  const remaining = Math.max(0, settings.freeDeliveryAmount - total)

  return (
    <div className="mx-auto max-w-3xl px-3 py-8 sm:px-4">
      <h1 className="font-display text-3xl">Your bag</h1>
      <div className="mt-4 rounded border border-sand p-3 text-sm">
        {remaining > 0
          ? `Add ${formatPKR(remaining)} more for free delivery`
          : 'Free delivery unlocked'}
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
          <div
            className="h-full bg-sage"
            style={{ width: `${Math.min(100, (total / settings.freeDeliveryAmount) * 100)}%` }}
          />
        </div>
      </div>

      {items.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-espresso/60">Your bag is empty.</p>
          <Link to="/collection/all" className="mt-4 inline-flex h-12 items-center bg-wine px-6 text-ivory">
            Continue shopping
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-6 divide-y divide-sand">
            {items.map((item) => (
              <li key={`${item.productId}-${item.color}-${item.size}`} className="flex gap-4 py-4">
                <img src={getImageSrc(item.image)} alt="" className="h-28 w-22 object-cover bg-sand" />
                <div className="flex-1">
                  <Link to={`/product/${item.slug}`} className="font-medium hover:text-wine">
                    {item.name}
                  </Link>
                  <p className="text-sm text-espresso/60">
                    {item.color} · EU {item.size}
                  </p>
                  <p className="text-wine">{formatPKR(item.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button type="button" className="flex h-10 w-10 items-center justify-center border border-sand" aria-label="Decrease" onClick={() => updateQty(item.productId, item.color, item.size, item.qty - 1)}>
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" className="flex h-10 w-10 items-center justify-center border border-sand" aria-label="Increase" onClick={() => updateQty(item.productId, item.color, item.size, item.qty + 1)}>
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" className="ml-auto text-xs underline" onClick={() => remove(item.productId, item.color, item.size)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-2 border-t border-sand pt-4 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(total)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{delivery ? formatPKR(delivery) : 'Free'}</span></div>
            <div className="flex justify-between text-base font-semibold"><span>Total</span><span>{formatPKR(total + delivery)}</span></div>
          </div>
          <Link to="/checkout" className="mt-6 flex h-12 items-center justify-center bg-wine text-sm font-medium text-ivory hover:bg-wine-dark">
            Proceed to checkout
          </Link>
        </>
      )}
    </div>
  )
}
