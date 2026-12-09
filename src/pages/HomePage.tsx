import { useMemo } from 'react'
import { Stories } from '@/components/home/Stories'
import { HeroSlider } from '@/components/home/HeroSlider'
import { CollectionGrid } from '@/components/home/CollectionGrid'
import { ProductRow } from '@/components/home/ProductRow'
import { Reels } from '@/components/home/Reels'
import { Reviews } from '@/components/home/Reviews'
import { Benefits } from '@/components/home/Benefits'
import { useContentStore } from '@/store/contentStore'
import { usePageMeta } from '@/hooks/usePageMeta'

export function HomePage() {
  usePageMeta(
    'OurFootwear — Every Step, Yours.',
    "Women's footwear online across Pakistan. Flats, heels, pumps, wedges & combos.",
  )
  const content = useContentStore((s) => s.content)!
  const sections = content.homeSections
  const products = useMemo(
    () => content.products.filter((p) => !p.hidden),
    [content.products],
  )

  const byTag = (tag: string, n = 4) =>
    products.filter((p) => p.tags.includes(tag) || p.category === tag).slice(0, n)
  const newArrivals = [...products]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 8)

  return (
    <>
      {sections.stories && <Stories />}
      {sections.hero && <HeroSlider />}
      {sections.collections && <CollectionGrid />}
      {sections.newArrivals && (
        <ProductRow
          title="New Arrivals"
          subtitle="Fresh silhouettes just in"
          viewAllTo="/collection/new-arrivals"
          products={newArrivals}
        />
      )}
      {sections.heels && (
        <ProductRow
          title="Heels"
          subtitle="Elevated for evenings and celebrations"
          viewAllTo="/collection/heels"
          products={byTag('heels')}
        />
      )}
      {sections.wedges && (
        <ProductRow
          title="Wedges"
          subtitle="Height with all-day ease"
          viewAllTo="/collection/wedges"
          products={byTag('wedges')}
        />
      )}
      {sections.flats && (
        <ProductRow
          title="Flats"
          subtitle="Soft steps for everyday polish"
          viewAllTo="/collection/flats"
          products={byTag('flats')}
        />
      )}
      {sections.reels && <Reels />}
      {sections.reviews && <Reviews />}
      {sections.benefits && <Benefits />}
    </>
  )
}
