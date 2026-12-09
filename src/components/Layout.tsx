import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnnouncementBar } from './AnnouncementBar'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileBottomBar } from './MobileBottomBar'
import { WhatsAppFloat } from './WhatsAppFloat'
import { SearchModal } from './SearchModal'
import { CartDrawer } from './CartDrawer'
import { Toast } from './Toast'
import { useContentStore } from '@/store/contentStore'

export function Layout() {
  const load = useContentStore((s) => s.load)
  const loading = useContentStore((s) => s.loading)
  const error = useContentStore((s) => s.error)
  const isDraft = useContentStore((s) => s.isDraft)
  const location = useLocation()

  useEffect(() => {
    void load()
  }, [load])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const isAdmin = location.pathname.startsWith('/admin')

  if (isAdmin) return <Outlet />

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-ivory">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-sand border-t-wine" />
      </div>
    )
  }

  if (error || !useContentStore.getState().content) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-ivory px-4 text-center">
        <p className="font-display text-2xl">Something went wrong</p>
        <p className="text-sm text-espresso/70">{error || 'Content unavailable'}</p>
        <button type="button" className="h-11 bg-wine px-5 text-ivory" onClick={() => void load()}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col">
      {isDraft && (
        <div className="bg-gold px-3 py-1.5 text-center text-[11px] font-medium text-espresso">
          Draft preview — visible only in this browser until you export & redeploy
        </div>
      )}
      <AnnouncementBar />
      <Header />
      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppFloat />
      <SearchModal />
      <CartDrawer />
      <Toast />
    </div>
  )
}
