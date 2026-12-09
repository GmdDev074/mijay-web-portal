import { NavLink } from 'react-router-dom'
import { Heart, Home, Search, ShoppingBag, Store } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useUiStore } from '@/store/uiStore'

export function MobileBottomBar() {
  const cartCount = useCartStore((s) => s.count())
  const setCartOpen = useCartStore((s) => s.setOpen)
  const wishCount = useWishlistStore((s) => s.count())
  const setSearchOpen = useUiStore((s) => s.setSearchOpen)

  const itemClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] ${isActive ? 'text-wine' : 'text-espresso/70'}`

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-sand bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      aria-label="Mobile"
    >
      <NavLink to="/" className={itemClass} end>
        <Home className="h-5 w-5" />
        Home
      </NavLink>
      <NavLink to="/collection/all" className={itemClass}>
        <Store className="h-5 w-5" />
        Shop
      </NavLink>
      <button
        type="button"
        className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] text-espresso/70"
        onClick={() => setSearchOpen(true)}
      >
        <Search className="h-5 w-5" />
        Search
      </button>
      <NavLink to="/wishlist" className={itemClass}>
        <span className="relative">
          <Heart className="h-5 w-5" />
          {wishCount > 0 && (
            <span className="absolute -right-2 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-wine px-0.5 text-[9px] text-ivory">
              {wishCount}
            </span>
          )}
        </span>
        Wishlist
      </NavLink>
      <button
        type="button"
        className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] text-espresso/70"
        onClick={() => setCartOpen(true)}
      >
        <span className="relative">
          <ShoppingBag className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-wine px-0.5 text-[9px] text-ivory">
              {cartCount}
            </span>
          )}
        </span>
        Cart
      </button>
    </nav>
  )
}
