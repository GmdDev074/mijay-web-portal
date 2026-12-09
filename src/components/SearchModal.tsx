import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { useUiStore } from '@/store/uiStore'
import { useContentStore } from '@/store/contentStore'
import { formatPKR } from '@/lib/format'

export function SearchModal() {
  const open = useUiStore((s) => s.searchOpen)
  const setOpen = useUiStore((s) => s.setSearchOpen)
  const products = useContentStore((s) => s.content?.products) || []
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const [q, setQ] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQ('')
      setTimeout(() => inputRef.current?.focus(), 50)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [open])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return []
    return products
      .filter((p) => !p.hidden)
      .filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.includes(term) ||
          p.tags.some((t) => t.includes(term)),
      )
      .slice(0, 12)
  }, [q, products])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70]">
      <button type="button" className="absolute inset-0 bg-espresso/50" aria-label="Close search" onClick={() => setOpen(false)} />
      <div className="relative mx-auto mt-0 max-h-[100dvh] w-full overflow-hidden bg-ivory shadow-xl sm:mt-16 sm:max-h-[80vh] sm:max-w-xl sm:rounded-lg">
        <div className="flex items-center gap-2 border-b border-sand px-3">
          <Search className="h-5 w-5 text-espresso/50" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search shoes, heels, flats…"
            className="h-14 flex-1 bg-transparent text-base outline-none"
            aria-label="Search products"
          />
          <button type="button" className="flex h-11 w-11 items-center justify-center" aria-label="Close" onClick={() => setOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto sm:max-h-[60vh]">
          {q && results.length === 0 && (
            <p className="p-6 text-center text-sm text-espresso/60">No matches for “{q}”.</p>
          )}
          <ul>
            {results.map((p) => (
              <li key={p.id}>
                <Link
                  to={`/product/${p.slug}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-sand/40"
                  onClick={() => setOpen(false)}
                >
                  <img
                    src={getImageSrc(p.colors[0].images[0])}
                    alt=""
                    className="h-14 w-14 object-cover bg-sand"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="text-sm text-wine">{formatPKR(p.price)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
