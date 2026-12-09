import { Link } from 'react-router-dom'
import { FacebookIcon, InstagramIcon } from './SocialIcons'
import { Logo } from './Logo'
import { useContentStore } from '@/store/contentStore'

export function Footer() {
  const settings = useContentStore((s) => s.content?.settings)
  if (!settings) return null

  return (
    <footer className="mt-auto bg-espresso text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:px-8 lg:py-16">
        <div>
          <Logo variant="stacked" tone="dark" height={52} className="mb-4" />
          <p className="mt-4 font-display text-xl italic text-ivory/90">Every Step, Yours.</p>
          <p className="mt-3 text-sm leading-relaxed text-ivory/60">
            Virtual store, delivering across Pakistan.
          </p>
          <Link
            to="/admin"
            className="mt-6 inline-flex h-11 items-center border border-ivory/25 px-4 text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition hover:border-gold hover:text-gold"
          >
            Admin login
          </Link>
        </div>
        <div>
          <h3 className="font-display text-lg">Quick links</h3>
          <ul className="mt-3 space-y-2 text-sm text-ivory/80">
            <li><Link to="/collection/all" className="hover:text-gold">Shop All</Link></li>
            <li><Link to="/collection/new-arrivals" className="hover:text-gold">New Arrivals</Link></li>
            <li><Link to="/size-guide" className="hover:text-gold">Size Guide</Link></li>
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link to="/faq" className="hover:text-gold">FAQ</Link></li>
            <li><Link to="/admin" className="hover:text-gold">Admin</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg">Policies</h3>
          <ul className="mt-3 space-y-2 text-sm text-ivory/80">
            <li><Link to="/returns" className="hover:text-gold">Return & Exchange</Link></li>
            <li><Link to="/privacy" className="hover:text-gold">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-gold">Terms</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-ivory/80">
            <li>
              <a href={`mailto:${settings.email}`} className="hover:text-gold">
                {settings.email}
              </a>
            </li>
            <li>
              <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="hover:text-gold">
                {settings.phone}
              </a>
            </li>
            <li>WhatsApp: +{settings.whatsapp}</li>
          </ul>
          <div className="mt-4 flex gap-2">
            {settings.social.instagram && (
              <a href={settings.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded border border-ivory/20 hover:border-gold hover:text-gold">
                <InstagramIcon />
              </a>
            )}
            {settings.social.facebook && (
              <a href={settings.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded border border-ivory/20 hover:border-gold hover:text-gold">
                <FacebookIcon />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/10 px-4 py-4 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} OurFootwear. All rights reserved.
        {' · '}
        <Link to="/admin" className="underline hover:text-gold">
          Admin
        </Link>
      </div>
    </footer>
  )
}
