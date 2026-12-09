import { useEffect, useRef } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { useContentStore } from '@/store/contentStore'

function ReelCard({
  poster,
  video,
  title,
}: {
  poster: string
  video: string
  title: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const isVideo = /\.(mp4|webm|ogg)$/i.test(video)

  useEffect(() => {
    const el = isVideo ? ref.current : imgRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (isVideo && ref.current) {
          if (entry.isIntersecting) void ref.current.play().catch(() => undefined)
          else ref.current.pause()
        }
      },
      { threshold: 0.55 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [isVideo])

  return (
    <div className="group relative min-w-0 flex-[0_0_72%] overflow-hidden bg-[#efe6d9] sm:flex-[0_0_42%] md:flex-[0_0_28%]">
      <div className="aspect-[9/16]">
        {isVideo ? (
          <video
            ref={ref}
            src={video}
            poster={poster}
            muted
            playsInline
            loop
            preload="none"
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            ref={imgRef}
            src={poster}
            alt={title}
            loading="lazy"
            className="img-zoom"
          />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
      <p className="absolute bottom-4 left-4 font-display text-xl text-ivory">{title}</p>
    </div>
  )
}

export function Reels() {
  const reels = [...(useContentStore((s) => s.content?.reels) || [])].sort(
    (a, b) => a.order - b.order,
  )
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const [emblaRef] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' })

  return (
    <section className="section-pad bg-espresso text-ivory">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <div className="mb-3 h-px w-10 bg-gold" />
          <h2 className="font-display text-[1.75rem] tracking-tight md:text-4xl">Styled by You</h2>
          <p className="mt-2 text-sm text-ivory/65 md:text-base">Looks inspired by our community</p>
        </div>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-3 md:gap-4">
            {reels.map((r) => (
              <ReelCard
                key={r.id}
                title={r.title}
                poster={getImageSrc(r.poster)}
                video={getImageSrc(r.video)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
