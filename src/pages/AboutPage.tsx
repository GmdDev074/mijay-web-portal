import { useContentStore } from '@/store/contentStore'
import { usePageMeta } from '@/hooks/usePageMeta'

export function AboutPage() {
  const about = useContentStore((s) => s.content!.pages.about)
  usePageMeta('About | OurFootwear', 'Virtual women\'s footwear store delivering across Pakistan.')

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-medium uppercase tracking-widest text-gold">OurFootwear</p>
      <h1 className="mt-2 font-display text-4xl">{about.title}</h1>
      <p className="mt-6 text-base leading-relaxed text-espresso/85">{about.story}</p>
      <div className="mt-8 border border-sand bg-sand/30 p-5">
        <p className="font-medium">We are a virtual store: shop online, delivered to your door.</p>
      </div>
      <h2 className="mt-10 font-display text-2xl">What we stand for</h2>
      <ul className="mt-4 space-y-3">
        {about.values.map((v) => (
          <li key={v} className="flex gap-3 text-sm">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-wine" />
            {v}
          </li>
        ))}
      </ul>
    </div>
  )
}
