import { useContentStore } from '@/store/contentStore'
import { usePageMeta } from '@/hooks/usePageMeta'

export function FaqPage() {
  const faq = useContentStore((s) => s.content!.pages.faq)
  usePageMeta('FAQ | OurFootwear', 'Answers about delivery, COD, exchange and sizing.')
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-4xl">FAQ</h1>
      <div className="mt-8 space-y-4">
        {faq.map((item) => (
          <details key={item.q} className="border border-sand p-4">
            <summary className="cursor-pointer font-medium">{item.q}</summary>
            <p className="mt-3 text-sm text-espresso/80">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

function Policy({ title, body, desc }: { title: string; body: string; desc: string }) {
  usePageMeta(`${title} | OurFootwear`, desc)
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-4xl">{title}</h1>
      <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-espresso/85">{body}</p>
    </div>
  )
}

export function ReturnsPage() {
  const body = useContentStore((s) => s.content!.pages.returnExchange)
  return <Policy title="Return & Exchange" body={body} desc="14-day exchange policy for OurFootwear." />
}

export function PrivacyPage() {
  const body = useContentStore((s) => s.content!.pages.privacy)
  return <Policy title="Privacy Policy" body={body} desc="How OurFootwear handles your information." />
}

export function TermsPage() {
  const body = useContentStore((s) => s.content!.pages.terms)
  return <Policy title="Terms" body={body} desc="Terms of sale for OurFootwear." />
}

export function NotFoundPage() {
  usePageMeta('Page not found | OurFootwear', 'This page does not exist.')
  return (
    <div className="px-4 py-24 text-center">
      <p className="text-sm uppercase tracking-widest text-gold">404</p>
      <h1 className="mt-2 font-display text-4xl">Step missed</h1>
      <p className="mt-3 text-sm text-espresso/70">This page isn’t in our collection.</p>
      <a href="/" className="mt-6 inline-flex h-12 items-center bg-wine px-6 text-ivory">
        Back home
      </a>
    </div>
  )
}
