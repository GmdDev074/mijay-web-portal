import { Link } from 'react-router-dom'
import { useContentStore } from '@/store/contentStore'
import { SectionHeader } from '@/components/SectionHeader'

export function CollectionGrid() {
  const tiles = [...(useContentStore((s) => s.content?.collectionTiles) || [])].sort(
    (a, b) => a.order - b.order,
  )
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const featured = tiles[0]
  const rest = tiles.slice(1)

  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Featured collections"
          subtitle="Curated silhouettes for every step of your day"
        />

        <div className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-5">
          {featured && (
            <Link
              to={featured.link}
              className="group relative col-span-1 row-span-1 aspect-[4/5] overflow-hidden bg-[#efe6d9] md:col-span-2 md:aspect-[16/10] lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[520px]"
            >
              <img
                src={getImageSrc(featured.image)}
                alt={featured.title}
                loading="lazy"
                className="img-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                  Shop the edit
                </p>
                <h3 className="mt-2 font-display text-3xl text-ivory md:text-4xl">{featured.title}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] text-ivory uppercase opacity-90 transition group-hover:gap-3">
                  Explore <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          )}

          {rest.map((t) => (
            <Link
              key={t.id}
              to={t.link}
              className="group relative aspect-[4/5] overflow-hidden bg-[#efe6d9]"
            >
              <img
                src={getImageSrc(t.image)}
                alt={t.title}
                loading="lazy"
                className="img-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/15 to-transparent transition group-hover:from-espresso/80" />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <h3 className="font-display text-xl text-ivory md:text-2xl">{t.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
