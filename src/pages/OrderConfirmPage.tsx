import { Link, useLocation } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta'

export function OrderConfirmPage() {
  usePageMeta('Complete your order | OurFootwear', 'Press Send in WhatsApp to finish your order.')
  const location = useLocation()
  const url = (location.state as { whatsappUrl?: string } | null)?.whatsappUrl

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="font-display text-3xl">Almost there</h1>
      <p className="mt-4 text-sm leading-relaxed text-espresso/80">
        Your order draft is ready in WhatsApp. Press <strong>Send</strong> in WhatsApp to complete
        your order. Our team will confirm stock and delivery details.
      </p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex h-12 items-center bg-sage px-6 text-sm font-medium text-ivory"
        >
          Open WhatsApp again
        </a>
      )}
      <div className="mt-4">
        <Link to="/" className="text-sm text-wine underline">
          Back to home
        </Link>
      </div>
    </div>
  )
}
