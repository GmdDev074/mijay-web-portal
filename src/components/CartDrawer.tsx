import { Link } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useContentStore } from '@/store/contentStore'
import { formatPKR } from '@/lib/format'

export function CartDrawer() {
  const { items, open, setOpen, updateQty, remove, subtotal } = useCartStore()
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const freeAmount = useContentStore((s) => s.content?.settings.freeDeliveryAmount) || 6000
  const total = subtotal()
  const remaining = Math.max(0, freeAmount - total)
  const progress = Math.min(100, (total / freeAmount) * 100)

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70]">
      <button type="button" className="absolute inset-0 bg-espresso/40" aria-label="Close cart" onClick={() => setOpen(false)} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-xl">
        <div className="flex items-center justify-between border-b border-sand px-4 py-3">
          <h2 className="font-display text-xl">Your bag</h2>
          <button type="button" className="flex h-11 w-11 items-center justify-center" aria-label="Close" onClick={() => setOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="border-b border-sand px-4 py-3">
          <p className="text-xs text-espresso/70">
            {remaining > 0
              ? `Add ${formatPKR(remaining)} more for free delivery`
              : 'You unlocked free delivery'}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
            <div className="h-full bg-sage transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {items.length === 0 && (
            <p className="py-10 text-center text-sm text-espresso/60">Your bag is empty.</p>
          )}
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={`${item.productId}-${item.color}-${item.size}`} className="flex gap-3">
                <img src={getImageSrc(item.image)} alt="" className="h-20 w-16 object-cover bg-sand" />
                <div className="min-w-0 flex-1">
                  <Link to={`/product/${item.slug}`} className="text-sm font-medium hover:text-wine" onClick={() => setOpen(false)}>
                    {item.name}
                  </Link>
                  <p className="text-xs text-espresso/60">
                    {item.color} · EU {item.size}
                  </p>
                  <p className="text-sm text-wine">{formatPKR(item.price)}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <button type="button" className="flex h-9 w-9 items-center justify-center border border-sand" aria-label="Decrease" onClick={() => updateQty(item.productId, item.color, item.size, item.qty - 1)}>
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm">{item.qty}</span>
                    <button type="button" className="flex h-9 w-9 items-center justify-center border border-sand" aria-label="Increase" onClick={() => updateQty(item.productId, item.color, item.size, item.qty + 1)}>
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
        </div>
        <div className="border-t border-sand p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="mb-3 flex justify-between text-sm">
            <span>Subtotal</span>
            <span className="font-semibold">{formatPKR(total)}</span>
          </div>
          <Link
            to="/cart"
            className="mb-2 flex h-12 items-center justify-center border border-espresso text-sm font-medium"
            onClick={() => setOpen(false)}
          >
            View bag
          </Link>
          <Link
            to="/checkout"
            className={`flex h-12 items-center justify-center text-sm font-medium text-ivory ${items.length ? 'bg-wine hover:bg-wine-dark' : 'pointer-events-none bg-espresso/30'}`}
            onClick={() => setOpen(false)}
          >
            Checkout
          </Link>
        </div>
      </aside>
    </div>
  )
}
