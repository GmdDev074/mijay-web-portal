import { PackageCheck, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react'

const items = [
  { icon: PackageCheck, title: 'Free Delivery', text: 'On orders above Rs. 6,000' },
  { icon: ShieldCheck, title: 'Check Before You Pay', text: 'Open, check, then pay COD' },
  { icon: RefreshCw, title: 'Easy Exchange', text: '14-day hassle-free exchange' },
  { icon: Sparkles, title: 'Comfort First', text: 'Designed for all-day wear' },
]

export function Benefits() {
  return (
    <section className="border-y border-sand/70 bg-sand/35">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <div
            key={title}
            className={`flex flex-col items-start gap-3 px-5 py-8 md:items-center md:px-6 md:py-10 md:text-center ${
              i % 2 === 1 ? 'border-l border-sand/70' : ''
            } ${i > 1 ? 'border-t border-sand/70 md:border-t-0' : ''} ${
              i >= 1 ? 'md:border-l md:border-sand/70' : ''
            }`}
          >
            <span className="flex h-11 w-11 items-center justify-center border border-gold/40 text-sage">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h3 className="text-sm font-semibold tracking-wide">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-espresso/65">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
