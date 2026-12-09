import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { FacebookIcon, InstagramIcon } from './SocialIcons'
import { Logo } from './Logo'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useUiStore } from '@/store/uiStore'
import { useContentStore } from '@/store/contentStore'
import { useEffect, useState } from 'react'

const shopLinks = [
  { to: '/collection/all', label: 'Shop All' },
  { to: '/collection/new-arrivals', label: 'New Arrivals' },
  { to: '/collection/flats', label: 'Flats' },
  { to: '/collection/heels', label: 'Heels' },
  { to: '/collection/pumps', label: 'Pumps' },
  { to: '/collection/wedges', label: 'Wedges' },
  { to: '/collection/last-pairs', label: 'Last Pairs' },
  { to: '/collection/shoe-bag-combo', label: 'Shoe & Bag Combo' },
]

const mainLinks = [
  { to: '/', label: 'Home' },
  { to: '/size-guide', label: 'Size Guide' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const cartCount = useCartStore((s) => s.count())
  const setCartOpen = useCartStore((s) => s.setOpen)
  const wishCount = useWishlistStore((s) => s.count())
  const { mobileNav, setMobileNav, setSearchOpen } = useUiStore()
  const social = useContentStore((s) => s.content?.settings.social)
  const [shopOpen, setShopOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    document.body.style.overflow = mobileNav ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileNav])

  return (
    <header className="sticky top-0 z-50 border-b border-sand/70 bg-ivory/90 shadow-[0_1px_0_rgba(43,30,26,0.04)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-3 sm:h-[4.25rem] sm:px-4 lg:px-8">
        <div className="flex min-w-[72px] items-center gap-2">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileNav(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden items-center gap-2 lg:flex">
            {social?.instagram && (
              <a href={social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center text-espresso/80 hover:text-wine">
                <InstagramIcon />
              </a>
            )}
            {social?.facebook && (
              <a href={social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center text-espresso/80 hover:text-wine">
                <FacebookIcon />
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-1 justify-center">
          <Logo variant="horizontal" height={32} className="sm:hidden" />
          <Logo variant="horizontal" height={40} className="hidden sm:block" />
        </div>

        <div className="flex min-w-[72px] items-center justify-end gap-0.5">
          <button
            type="button"
            aria-label="Search"
            className="flex h-11 w-11 items-center justify-center hover:text-wine"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="h-5 w-5" />
          </button>
          <Link to="/wishlist" aria-label={`Wishlist, ${wishCount} items`} className="relative flex h-11 w-11 items-center justify-center hover:text-wine">
            <Heart className="h-5 w-5" />
            {wishCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-wine px-1 text-[10px] text-ivory">
                {wishCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label={`Cart, ${cartCount} items`}
            className="relative flex h-11 w-11 items-center justify-center hover:text-wine"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-wine px-1 text-[10px] text-ivory">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-sand/50 lg:block" aria-label="Primary">
        <ul className="mx-auto flex max-w-7xl items-center justify-center gap-0.5 px-4 py-2.5 text-[12px] font-medium tracking-[0.14em] uppercase">
          <li>
            <NavLink to="/" className={({ isActive }) => `px-3.5 py-2 transition hover:text-wine ${isActive ? 'text-wine' : 'text-espresso/80'}`}>
              Home
            </NavLink>
          </li>
          <li
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <button
              type="button"
              className="px-3.5 py-2 text-espresso/80 transition hover:text-wine"
              aria-expanded={shopOpen}
              onClick={() => navigate('/collection/all')}
            >
              Shop
            </button>
            {shopOpen && (
              <div className="absolute left-0 top-full z-50 min-w-[240px] border border-sand/80 bg-ivory/98 py-3 shadow-[0_12px_40px_rgba(43,30,26,0.12)] backdrop-blur">
                {shopLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="block px-5 py-2.5 text-[12px] font-medium tracking-[0.1em] uppercase text-espresso/80 transition hover:bg-sand/40 hover:text-wine"
                    onClick={() => setShopOpen(false)}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </li>
          {mainLinks.slice(1).map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `px-3.5 py-2 transition hover:text-wine ${isActive ? 'text-wine' : 'text-espresso/80'}`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {mobileNav && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-espresso/40"
            aria-label="Close menu"
            onClick={() => setMobileNav(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-[min(88vw,320px)] flex-col bg-ivory shadow-xl">
            <div className="flex items-center justify-between border-b border-sand px-4 py-3">
              <Logo variant="icon" height={36} />
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center"
                aria-label="Close menu"
                onClick={() => setMobileNav(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-2 py-3">
              <Link to="/" className="block px-3 py-3 text-base" onClick={() => setMobileNav(false)}>
                Home
              </Link>
              <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wider text-espresso/50">
                Shop
              </p>
              {shopLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="block px-3 py-3 text-base"
                  onClick={() => setMobileNav(false)}
                >
                  {l.label}
                </Link>
              ))}
              {mainLinks.slice(1).map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="block px-3 py-3 text-base"
                  onClick={() => setMobileNav(false)}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
