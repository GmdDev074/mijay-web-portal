import { MessageCircle } from 'lucide-react'
import { useContentStore } from '@/store/contentStore'
import { whatsappUrl } from '@/lib/format'

export function WhatsAppFloat() {
  const wa = useContentStore((s) => s.content?.settings.whatsapp)
  if (!wa) return null
  return (
    <a
      href={whatsappUrl(wa, 'Hi OurFootwear! I have a question.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[4.75rem] right-3 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-ivory shadow-lg transition hover:scale-105 md:bottom-6 md:right-6"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  )
}
