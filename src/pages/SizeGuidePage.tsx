import { useContentStore } from '@/store/contentStore'
import { usePageMeta } from '@/hooks/usePageMeta'

export function SizeGuidePage() {
  usePageMeta('Size Guide | OurFootwear', 'EU, UK, US and cm size chart for women\'s footwear.')
  const guide = useContentStore((s) => s.content!.sizeGuide)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-4xl">Size guide</h1>
      <p className="mt-3 text-sm text-espresso/70">Match your foot length to find the best EU size.</p>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[320px] text-left text-sm">
          <thead>
            <tr className="border-b border-espresso/20 bg-sand/50">
              <th className="px-3 py-3">EU</th>
              <th className="px-3 py-3">UK</th>
              <th className="px-3 py-3">US</th>
              <th className="px-3 py-3">Foot (cm)</th>
            </tr>
          </thead>
          <tbody>
            {guide.rows.map((r) => (
              <tr key={r.eu} className="border-b border-sand">
                <td className="px-3 py-3 font-medium">{r.eu}</td>
                <td className="px-3 py-3">{r.uk}</td>
                <td className="px-3 py-3">{r.us}</td>
                <td className="px-3 py-3">{r.cm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-10 font-display text-2xl">How to measure</h2>
      <p className="mt-3 text-sm leading-relaxed text-espresso/80">{guide.howToMeasure}</p>
    </div>
  )
}
