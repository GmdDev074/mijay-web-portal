import { Link } from 'react-router-dom'

interface Props {
  title: string
  subtitle?: string
  viewAllTo?: string
  viewAllLabel?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  title,
  subtitle,
  viewAllTo,
  viewAllLabel = 'View all',
  align = 'left',
}: Props) {
  return (
    <div
      className={`mb-8 flex flex-wrap items-end gap-4 ${
        align === 'center' ? 'justify-center text-center' : 'justify-between'
      }`}
    >
      <div className={align === 'center' ? 'mx-auto' : ''}>
        <div className={`mb-3 h-px w-10 bg-gold ${align === 'center' ? 'mx-auto' : ''}`} />
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </div>
      {viewAllTo && (
        <Link
          to={viewAllTo}
          className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-wine"
        >
          {viewAllLabel}
          <span className="transition group-hover:translate-x-1" aria-hidden>
            →
          </span>
        </Link>
      )}
    </div>
  )
}
