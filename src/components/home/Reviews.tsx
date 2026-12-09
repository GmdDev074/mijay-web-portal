import useEmblaCarousel from 'embla-carousel-react'
import { Star } from 'lucide-react'
import { useContentStore } from '@/store/contentStore'

export function Reviews() {
  const reviews = (useContentStore((s) => s.content?.reviews) || []).filter((r) => !r.hidden)
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start' })
  const avg =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0

  return (
    <section className="section-pad bg-sand/25">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 h-px w-10 bg-gold" />
            <h2 className="section-title">Customer love</h2>
            <p className="section-sub">Notes from women across Pakistan</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.round(avg) ? 'fill-gold' : ''}`}
                />
              ))}
            </div>
            <span className="font-semibold tabular-nums">{avg.toFixed(1)}</span>
            <span className="text-espresso/45">({reviews.length})</span>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {reviews.map((r) => (
              <blockquote
                key={r.id}
                className="min-w-0 flex-[0_0_85%] border border-sand/80 bg-ivory/90 p-6 sm:flex-[0_0_45%] lg:flex-[0_0_31%]"
              >
                <div className="flex text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? 'fill-gold' : ''}`} />
                  ))}
                </div>
                <p className="mt-4 font-display text-lg leading-relaxed text-espresso/90">
                  “{r.text}”
                </p>
                <footer className="mt-5 flex items-center gap-2 text-xs tracking-wide text-espresso/55">
                  <span className="font-semibold text-espresso/80">{r.name}</span>
                  <span>·</span>
                  <span>{r.city}</span>
                  {r.sample && (
                    <span className="ml-1 border border-sand px-1.5 py-0.5 text-[10px] uppercase tracking-wider">
                      Sample
                    </span>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
