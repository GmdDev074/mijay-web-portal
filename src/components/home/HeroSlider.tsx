import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useContentStore } from '@/store/contentStore'

export function HeroSlider() {
  const slides = [...(useContentStore((s) => s.content?.heroSlides) || [])].sort(
    (a, b) => a.order - b.order,
  )
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 30 })
  const [index, setIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!embla) return
    setIndex(embla.selectedScrollSnap())
  }, [embla])

  useEffect(() => {
    if (!embla) return
    onSelect()
    embla.on('select', onSelect)
    const id = setInterval(() => embla.scrollNext(), 6000)
    return () => {
      clearInterval(id)
      embla.off('select', onSelect)
    }
  }, [embla, onSelect])

  if (!slides.length) return null

  return (
    <section className="relative" aria-label="Hero">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, i) => (
            <div key={slide.id} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative min-h-[72vh] w-full md:min-h-[78vh] lg:min-h-[85vh]">
                <img
                  src={getImageSrc(slide.imageMobile)}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover md:hidden"
                />
                <img
                  src={getImageSrc(slide.imageDesktop)}
                  alt=""
                  className="absolute inset-0 hidden h-full w-full object-cover md:block"
                />
                <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(43,30,26,0.72)_0%,rgba(43,30,26,0.35)_45%,rgba(43,30,26,0.15)_100%)]" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-espresso/10" />

                <div className="absolute inset-0 flex items-end md:items-center">
                  <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-24 sm:px-8 md:pb-0 lg:px-10">
                    {i === index && (
                      <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease: 'easeOut' }}
                        className="max-w-xl text-ivory"
                      >
                        <p className="mb-4 text-[11px] font-semibold tracking-[0.28em] text-gold uppercase">
                          OurFootwear
                        </p>
                        <h1 className="font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                          {slide.headline}
                        </h1>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/85 sm:text-base md:text-lg">
                          {slide.subtext}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                          <Link to={slide.buttonLink} className="btn-primary shadow-lg shadow-espresso/20">
                            {slide.buttonText}
                          </Link>
                          <Link
                            to="/collection/all"
                            className="inline-flex h-12 items-center border border-ivory/40 px-7 text-[13px] font-semibold tracking-[0.08em] text-ivory uppercase transition hover:bg-ivory hover:text-espresso"
                          >
                            Shop all
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-8 bg-ivory' : 'w-1.5 bg-ivory/40 hover:bg-ivory/70'
            }`}
            onClick={() => embla?.scrollTo(i)}
          />
        ))}
      </div>
    </section>
  )
}
