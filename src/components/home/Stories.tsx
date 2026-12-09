import { useContentStore } from '@/store/contentStore'
import { useUiStore } from '@/store/uiStore'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'

export function Stories() {
  const stories = useContentStore((s) => s.content?.stories) || []
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const { storyIndex, setStoryIndex } = useUiStore()
  const sorted = [...stories].sort((a, b) => a.order - b.order)

  useEffect(() => {
    if (storyIndex === null) return
    const t = setTimeout(() => {
      if (storyIndex < sorted.length - 1) setStoryIndex(storyIndex + 1)
      else setStoryIndex(null)
    }, 4000)
    return () => clearTimeout(t)
  }, [storyIndex, sorted.length, setStoryIndex])

  return (
    <section className="border-b border-sand/60 bg-ivory/80 px-4 py-5 sm:px-6 lg:px-8" aria-label="Stories">
      <div className="mx-auto max-w-7xl">
        <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-1 md:justify-center md:gap-6">
          {sorted.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className="group flex w-[76px] shrink-0 flex-col items-center gap-2"
              onClick={() => setStoryIndex(i)}
            >
              <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gradient-to-tr from-wine via-gold to-sand p-[2px] transition group-hover:scale-105">
                <img
                  src={getImageSrc(s.cover)}
                  alt=""
                  className="h-full w-full rounded-full border-[3px] border-ivory object-cover"
                  loading="lazy"
                />
              </span>
              <span className="truncate text-[11px] font-medium tracking-wide text-espresso/80">
                {s.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {storyIndex !== null && sorted[storyIndex] && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center text-ivory"
              aria-label="Close story"
              onClick={() => setStoryIndex(null)}
            >
              <X className="h-6 w-6" />
            </button>
            <div className="relative h-full max-h-[100dvh] w-full max-w-md">
              <div className="absolute inset-x-3 top-3 flex gap-1">
                {sorted.map((_, i) => (
                  <div key={i} className="h-0.5 flex-1 overflow-hidden rounded bg-ivory/30">
                    <div
                      className={`h-full bg-ivory ${i < storyIndex! ? 'w-full' : i === storyIndex ? '' : 'w-0'}`}
                      style={i === storyIndex ? { animation: 'grow 4s linear forwards' } : undefined}
                    />
                  </div>
                ))}
              </div>
              <img
                src={getImageSrc(sorted[storyIndex].media)}
                alt={sorted[storyIndex].title}
                className="h-full w-full object-contain"
              />
              <p className="absolute bottom-8 inset-x-0 text-center font-display text-2xl text-ivory">
                {sorted[storyIndex].title}
              </p>
              <button
                type="button"
                className="absolute inset-y-0 left-0 w-1/3"
                aria-label="Previous"
                onClick={() => setStoryIndex(storyIndex > 0 ? storyIndex - 1 : null)}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 w-1/3"
                aria-label="Next"
                onClick={() =>
                  setStoryIndex(storyIndex < sorted.length - 1 ? storyIndex + 1 : null)
                }
              />
            </div>
            <style>{`@keyframes grow { from { width: 0 } to { width: 100% } }`}</style>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
