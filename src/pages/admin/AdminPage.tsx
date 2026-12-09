import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { ADMIN_PASSWORD, ADMIN_SESSION_KEY, ADMIN_USERNAME } from '@/config'
import { useContentStore } from '@/store/contentStore'
import { useUiStore } from '@/store/uiStore'
import { exportSiteZip, importSiteZip } from '@/lib/exportContent'
import { compressImage, blobToDataUrl } from '@/lib/idb'
import type { Product, SiteContent } from '@/types'
import { Logo } from '@/components/Logo'
import { Toast } from '@/components/Toast'
import { formatPKR } from '@/lib/format'

function useAdminAuth() {
  const [ok, setOk] = useState(() => sessionStorage.getItem(ADMIN_SESSION_KEY) === '1')
  const login = (username: string, password: string) => {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1')
      setOk(true)
      return true
    }
    return false
  }
  const logout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY)
    setOk(false)
  }
  return { ok, login, logout }
}

function Login({ onLogin }: { onLogin: (username: string, password: string) => boolean }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(234,220,200,0.7),_transparent_55%),linear-gradient(180deg,#faf7f2,#efe6d9)]" />
      <form
        className="relative w-full max-w-md border border-sand/80 bg-ivory/95 p-7 shadow-[0_24px_80px_rgba(43,30,26,0.08)] backdrop-blur sm:p-9"
        onSubmit={(e) => {
          e.preventDefault()
          if (!onLogin(username.trim(), password)) setErr('Incorrect username or password')
          else setErr('')
        }}
      >
        <div className="mb-2 flex justify-center">
          <Logo variant="stacked" height={56} to={false} />
        </div>
        <div className="mx-auto mb-6 mt-5 h-px w-10 bg-gold" />
        <h1 className="text-center font-display text-3xl tracking-tight">Admin login</h1>
        <p className="mt-2 text-center text-sm text-espresso/55">
          Manage products, banners and store settings
        </p>

        <div className="mt-8 space-y-4">
          <label className="admin-label" htmlFor="admin-username">
            Username
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              className="admin-input"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
            />
          </label>
          <label className="admin-label" htmlFor="admin-password">
            Password
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              className="admin-input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        </div>

        {err && (
          <p className="mt-3 border border-wine/20 bg-wine/5 px-3 py-2 text-xs text-wine">{err}</p>
        )}

        <button type="submit" className="admin-btn-primary mt-6 w-full h-12">
          Enter admin
        </button>
        <Link
          to="/"
          className="mt-4 block text-center text-[12px] font-semibold tracking-[0.12em] text-wine uppercase"
        >
          ← Back to store
        </Link>
      </form>
    </div>
  )
}

function save(content: SiteContent, blobs?: Record<string, string>) {
  return useContentStore.getState().setDraft(content, blobs)
}

function AdminShell({ logout }: { logout: () => void }) {
  const content = useContentStore((s) => s.content)!
  const isDraft = useContentStore((s) => s.isDraft)
  const imageBlobs = useContentStore((s) => s.imageBlobs)
  const resetToPublished = useContentStore((s) => s.resetToPublished)
  const showToast = useUiStore((s) => s.showToast)
  const navigate = useNavigate()
  const [tab, setTab] = useState<'products' | 'home' | 'reviews' | 'settings'>('products')

  const nav = [
    { id: 'products' as const, label: 'Products' },
    { id: 'home' as const, label: 'Home' },
    { id: 'reviews' as const, label: 'Reviews' },
    { id: 'settings' as const, label: 'Settings' },
  ]

  return (
    <div className="min-h-dvh bg-[linear-gradient(180deg,#faf7f2_0%,#f3ebe0_100%)] pb-24">
      <header className="sticky top-0 z-40 border-b border-espresso/20 bg-espresso text-ivory">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-display text-xl tracking-tight">OurFootwear Admin</p>
            <p className="mt-0.5 text-[10px] tracking-[0.08em] text-ivory/55 uppercase">
              Visible only to you until export & redeploy
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link to="/" className="admin-btn-ghost !border-ivory/25 !text-ivory hover:!border-gold hover:!text-gold">
              Store
            </Link>
            <button type="button" className="admin-btn-ghost !border-ivory/25 !text-ivory" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
        {isDraft && (
          <div className="bg-gold px-3 py-2 text-center text-[11px] font-semibold tracking-[0.1em] text-espresso uppercase">
            Draft active · content v{content.settings.contentVersion}
          </div>
        )}
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="admin-card mb-6">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-espresso/50 uppercase">
            Publishing
          </p>
          <p className="mt-1 text-sm text-espresso/70">
            Edit freely, then export a ZIP and copy it into <code className="text-wine">public/</code> before redeploying.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="admin-btn-primary"
              onClick={async () => {
                try {
                  await exportSiteZip(content, imageBlobs)
                  showToast('ZIP downloaded — copy into public/ and redeploy')
                } catch {
                  showToast('Export failed', 'error')
                }
              }}
            >
              Export site content
            </button>
            <label className="admin-btn-ghost cursor-pointer">
              Import ZIP
              <input
                type="file"
                accept=".zip"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0]
                  if (!file) return
                  try {
                    const { content: c, imageBlobs: b } = await importSiteZip(file)
                    await save(c, b)
                    showToast('Imported — previewing draft')
                  } catch (err) {
                    showToast(err instanceof Error ? err.message : 'Import failed', 'error')
                  }
                }}
              />
            </label>
            <button
              type="button"
              className="admin-btn-ghost"
              onClick={async () => {
                if (!confirm('Reset to published content and discard draft?')) return
                await resetToPublished()
                showToast('Reset to published content')
              }}
            >
              Reset to published
            </button>
          </div>
        </div>

        <div className="mb-6 flex gap-1 overflow-x-auto border-b border-sand/80">
          {nav.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`h-12 shrink-0 px-4 text-[12px] font-semibold tracking-[0.14em] uppercase transition ${
                tab === n.id
                  ? 'border-b-2 border-wine text-wine'
                  : 'text-espresso/50 hover:text-espresso'
              }`}
              onClick={() => {
                setTab(n.id)
                navigate(`/admin/${n.id}`)
              }}
            >
              {n.label}
            </button>
          ))}
        </div>

        <Routes>
          <Route index element={<Navigate to="products" replace />} />
          <Route path="products" element={<ProductsAdmin />} />
          <Route path="home" element={<HomeAdmin />} />
          <Route path="reviews" element={<ReviewsAdmin />} />
          <Route path="settings" element={<SettingsAdmin />} />
        </Routes>
      </div>
      <Toast />
    </div>
  )
}

function ProductsAdmin() {
  const content = useContentStore((s) => s.content)!
  const imageBlobs = useContentStore((s) => s.imageBlobs)
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const showToast = useUiStore((s) => s.showToast)
  const [edit, setEdit] = useState<Product | null>(null)

  const upsert = async (p: Product) => {
    const products = content.products.some((x) => x.id === p.id)
      ? content.products.map((x) => (x.id === p.id ? p : x))
      : [...content.products, p]
    await save({ ...content, products })
    setEdit(null)
    showToast('Product saved')
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl tracking-tight">Products</h2>
          <p className="mt-1 text-sm text-espresso/55">{content.products.length} styles in catalogue</p>
        </div>
        <button
          type="button"
          className="admin-btn-dark"
          onClick={() =>
            setEdit({
              id: `p${Date.now()}`,
              name: 'New Style',
              slug: `new-style-${Date.now()}`,
              description: 'Describe this pair…',
              category: 'flats',
              price: 2500,
              colors: [{ name: 'Black', hex: '#1a1a1a', images: ['/images/products/pool-1-a.jpg'] }],
              sizes: [36, 37, 38, 39, 40],
              soldOut: false,
              tags: ['new'],
              createdAt: new Date().toISOString(),
            })
          }
        >
          Add product
        </button>
      </div>

      <ul className="space-y-3">
        {content.products.map((p) => (
          <li key={p.id} className="admin-card flex flex-col gap-3 sm:flex-row sm:items-center">
            <img
              src={getImageSrc(p.colors[0]?.images[0] || '')}
              alt=""
              className="h-24 w-20 shrink-0 object-cover bg-sand sm:h-16 sm:w-14"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-lg leading-tight">{p.name}</p>
              <p className="mt-1 text-xs tracking-wide text-espresso/55">
                <span className="capitalize">{p.category.replace(/-/g, ' ')}</span>
                {' · '}
                {formatPKR(p.price)}
                {p.hidden ? ' · Hidden' : ''}
                {p.soldOut ? ' · Sold out' : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button type="button" className="admin-btn-ghost !h-10" onClick={() => setEdit(p)}>
                Edit
              </button>
              <button
                type="button"
                className="admin-btn-ghost !h-10"
                onClick={async () => {
                  await save({
                    ...content,
                    products: content.products.map((x) =>
                      x.id === p.id ? { ...x, hidden: !x.hidden } : x,
                    ),
                  })
                  showToast(p.hidden ? 'Product shown' : 'Product hidden')
                }}
              >
                {p.hidden ? 'Show' : 'Hide'}
              </button>
              <button
                type="button"
                className="admin-btn-danger !h-10"
                onClick={async () => {
                  if (!confirm(`Delete ${p.name}?`)) return
                  await save({ ...content, products: content.products.filter((x) => x.id !== p.id) })
                  showToast('Deleted')
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {edit && (
        <ProductEditor
          product={edit}
          onClose={() => setEdit(null)}
          onSave={upsert}
          imageBlobs={imageBlobs}
        />
      )}
    </div>
  )
}

function ProductEditor({
  product,
  onClose,
  onSave,
  imageBlobs,
}: {
  product: Product
  onClose: () => void
  onSave: (p: Product) => Promise<void>
  imageBlobs: Record<string, string>
}) {
  const [p, setP] = useState(product)
  const getImageSrc = useContentStore((s) => s.getImageSrc)
  const showToast = useUiStore((s) => s.showToast)
  const content = useContentStore((s) => s.content)!

  const uploadImage = async (file: File, colorIndex: number) => {
    try {
      const blob = await compressImage(file)
      const dataUrl = await blobToDataUrl(blob)
      const path = `/images/products/${p.slug}-${colorIndex}-${Date.now()}.webp`
      const colors = [...p.colors]
      colors[colorIndex] = {
        ...colors[colorIndex],
        images: [...colors[colorIndex].images, path],
      }
      setP({ ...p, colors })
      await save(content, { ...imageBlobs, ...useContentStore.getState().imageBlobs, [path]: dataUrl })
      await useContentStore.getState().setDraft(
        { ...content, products: content.products.map((x) => (x.id === p.id ? { ...p, colors } : x)) },
        { ...useContentStore.getState().imageBlobs, [path]: dataUrl },
      )
      showToast('Image added')
    } catch {
      showToast('Image upload failed', 'error')
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-espresso/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="mx-auto max-w-lg border border-sand bg-ivory shadow-[0_24px_80px_rgba(43,30,26,0.2)]">
        <div className="border-b border-sand/80 px-5 py-4">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">Catalogue</p>
          <h2 className="mt-1 font-display text-2xl tracking-tight">Edit product</h2>
        </div>
        <div className="space-y-4 px-5 py-5 text-sm">
          {(
            [
              ['name', 'Name'],
              ['slug', 'Slug'],
              ['description', 'Description'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="admin-label">
              {label}
              {key === 'description' ? (
                <textarea
                  className="admin-input !h-auto py-3"
                  rows={3}
                  value={p[key]}
                  onChange={(e) => setP({ ...p, [key]: e.target.value })}
                />
              ) : (
                <input
                  className="admin-input"
                  value={p[key]}
                  onChange={(e) => setP({ ...p, [key]: e.target.value })}
                />
              )}
            </label>
          ))}
          <label className="admin-label">
            Category
            <select
              className="admin-input"
              value={p.category}
              onChange={(e) => setP({ ...p, category: e.target.value as Product['category'] })}
            >
              {['flats', 'heels', 'pumps', 'wedges', 'last-pairs', 'shoe-bag-combo'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="admin-label">
              Price
              <input
                type="number"
                className="admin-input"
                value={p.price}
                onChange={(e) => setP({ ...p, price: Number(e.target.value) })}
              />
            </label>
            <label className="admin-label">
              Old price
              <input
                type="number"
                className="admin-input"
                value={p.oldPrice || ''}
                onChange={(e) =>
                  setP({ ...p, oldPrice: e.target.value ? Number(e.target.value) : undefined })
                }
              />
            </label>
          </div>
          <label className="admin-label">
            Sizes (comma-separated)
            <input
              className="admin-input"
              value={p.sizes.join(',')}
              onChange={(e) =>
                setP({
                  ...p,
                  sizes: e.target.value
                    .split(',')
                    .map((s) => Number(s.trim()))
                    .filter(Boolean),
                })
              }
            />
          </label>
          <label className="admin-label">
            Tags (comma-separated)
            <input
              className="admin-input"
              value={p.tags.join(',')}
              onChange={(e) =>
                setP({
                  ...p,
                  tags: e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </label>
          <label className="flex h-12 items-center gap-3 border border-sand/80 px-3 text-sm">
            <input
              type="checkbox"
              checked={p.soldOut}
              onChange={(e) => setP({ ...p, soldOut: e.target.checked })}
            />
            Mark as sold out
          </label>

          {p.colors.map((c, ci) => (
            <div key={ci} className="border border-sand/80 bg-sand/15 p-3">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-espresso/50 uppercase">
                Colour {ci + 1}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  className="admin-input !mt-0"
                  value={c.name}
                  placeholder="Colour name"
                  onChange={(e) => {
                    const colors = [...p.colors]
                    colors[ci] = { ...c, name: e.target.value }
                    setP({ ...p, colors })
                  }}
                />
                <input
                  className="admin-input !mt-0"
                  value={c.hex}
                  placeholder="#hex"
                  onChange={(e) => {
                    const colors = [...p.colors]
                    colors[ci] = { ...c, hex: e.target.value }
                    setP({ ...p, colors })
                  }}
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {c.images.map((img, ii) => (
                  <div key={img} className="relative">
                    <img src={getImageSrc(img)} alt="" className="h-20 w-16 object-cover bg-sand" />
                    <button
                      type="button"
                      className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center bg-wine text-xs text-ivory"
                      onClick={() => {
                        const colors = [...p.colors]
                        const images = c.images.filter((_, i) => i !== ii)
                        colors[ci] = { ...c, images }
                        setP({ ...p, colors })
                      }}
                    >
                      ×
                    </button>
                    {ii > 0 && (
                      <button
                        type="button"
                        className="mt-1 block w-full text-center text-[10px] font-semibold tracking-wide text-wine uppercase"
                        onClick={() => {
                          const colors = [...p.colors]
                          const images = [...c.images]
                          ;[images[0], images[ii]] = [images[ii], images[0]]
                          colors[ci] = { ...c, images }
                          setP({ ...p, colors })
                        }}
                      >
                        Main
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <label className="admin-btn-ghost mt-3 cursor-pointer !h-10">
                Add image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    if (f) void uploadImage(f, ci)
                  }}
                />
              </label>
            </div>
          ))}
          <button
            type="button"
            className="text-[12px] font-semibold tracking-[0.1em] text-wine uppercase"
            onClick={() =>
              setP({
                ...p,
                colors: [...p.colors, { name: 'New', hex: '#2B1E1A', images: [] }],
              })
            }
          >
            + Add colour
          </button>
        </div>
        <div className="sticky bottom-0 flex gap-2 border-t border-sand/80 bg-ivory px-5 py-4">
          <button type="button" className="admin-btn-primary flex-1" onClick={() => void onSave(p)}>
            Save product
          </button>
          <button type="button" className="admin-btn-ghost flex-1" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

function HomeAdmin() {
  const content = useContentStore((s) => s.content)!
  const imageBlobs = useContentStore((s) => s.imageBlobs)
  const showToast = useUiStore((s) => s.showToast)
  const sections = content.homeSections

  const upload = async (file: File, path: string, apply: (c: SiteContent) => SiteContent) => {
    const blob = await compressImage(file)
    const dataUrl = await blobToDataUrl(blob)
    const next = apply(content)
    await save(next, { ...imageBlobs, [path]: dataUrl })
    showToast('Updated')
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl tracking-tight">Home page</h2>
        <p className="mt-1 text-sm text-espresso/55">Control sections, heroes and story tiles</p>
      </div>

      <section className="admin-card">
        <h3 className="font-display text-xl">Section visibility</h3>
        <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3">
          {(Object.keys(sections) as (keyof typeof sections)[]).map((key) => (
            <label
              key={key}
              className="flex h-12 items-center gap-2.5 border border-sand/80 px-3 text-sm capitalize"
            >
              <input
                type="checkbox"
                checked={sections[key]}
                onChange={async (e) => {
                  await save({
                    ...content,
                    homeSections: { ...sections, [key]: e.target.checked },
                  })
                }}
              />
              {key}
            </label>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-display text-xl">Hero slides</h3>
        <ul className="mt-4 space-y-3">
          {content.heroSlides.map((h, i) => (
            <li key={h.id} className="admin-card space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.14em] text-espresso/45 uppercase">
                Slide {i + 1}
              </p>
              <input
                className="admin-input !mt-0"
                value={h.headline}
                onChange={async (e) => {
                  const heroSlides = [...content.heroSlides]
                  heroSlides[i] = { ...h, headline: e.target.value }
                  await save({ ...content, heroSlides })
                }}
              />
              <input
                className="admin-input !mt-0"
                value={h.subtext}
                onChange={async (e) => {
                  const heroSlides = [...content.heroSlides]
                  heroSlides[i] = { ...h, subtext: e.target.value }
                  await save({ ...content, heroSlides })
                }}
              />
              <div className="flex flex-wrap gap-2">
                <label className="admin-btn-ghost cursor-pointer !h-10">
                  Desktop image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (!f) return
                      const path = `/images/heroes/${h.id}-desktop.webp`
                      void upload(f, path, (c) => {
                        const heroSlides = [...c.heroSlides]
                        heroSlides[i] = { ...h, imageDesktop: path }
                        return { ...c, heroSlides }
                      })
                    }}
                  />
                </label>
                <label className="admin-btn-ghost cursor-pointer !h-10">
                  Mobile image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (!f) return
                      const path = `/images/heroes/${h.id}-mobile.webp`
                      void upload(f, path, (c) => {
                        const heroSlides = [...c.heroSlides]
                        heroSlides[i] = { ...h, imageMobile: path }
                        return { ...c, heroSlides }
                      })
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="admin-btn-danger !h-10"
                  onClick={async () => {
                    if (!confirm('Remove this slide?')) return
                    await save({
                      ...content,
                      heroSlides: content.heroSlides.filter((x) => x.id !== h.id),
                    })
                  }}
                >
                  Remove
                </button>
                {i > 0 && (
                  <button
                    type="button"
                    className="admin-btn-ghost !h-10"
                    onClick={async () => {
                      const heroSlides = [...content.heroSlides]
                      ;[heroSlides[i - 1], heroSlides[i]] = [heroSlides[i], heroSlides[i - 1]]
                      heroSlides.forEach((s, idx) => (s.order = idx + 1))
                      await save({ ...content, heroSlides })
                    }}
                  >
                    Move up
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="admin-btn-ghost mt-3"
          onClick={async () => {
            await save({
              ...content,
              heroSlides: [
                ...content.heroSlides,
                {
                  id: `h${Date.now()}`,
                  headline: 'New headline',
                  subtext: 'Supporting line',
                  buttonText: 'Shop now',
                  buttonLink: '/collection/all',
                  imageDesktop: '/images/heroes/hero-1-desktop.jpg',
                  imageMobile: '/images/heroes/hero-1-mobile.jpg',
                  order: content.heroSlides.length + 1,
                },
              ],
            })
          }}
        >
          Add hero slide
        </button>
      </section>

      <section className="admin-card">
        <h3 className="font-display text-xl">Stories / Reels / Collections</h3>
        <p className="mt-1 text-sm text-espresso/55">Edit titles or remove tiles below.</p>
        {(['stories', 'reels', 'collectionTiles'] as const).map((key) => (
          <div key={key} className="mt-5">
            <h4 className="text-[11px] font-semibold tracking-[0.14em] text-espresso/50 uppercase">
              {key}
            </h4>
            <ul className="mt-2 space-y-2">
              {content[key].map((item, i) => (
                <li key={item.id} className="flex flex-wrap items-center gap-2 border border-sand/70 p-2">
                  <input
                    className="admin-input !mt-0 flex-1"
                    value={'title' in item ? item.title : ''}
                    onChange={async (e) => {
                      const list = [...content[key]] as typeof content.stories
                      list[i] = { ...item, title: e.target.value } as (typeof list)[number]
                      await save({ ...content, [key]: list })
                    }}
                  />
                  <button
                    type="button"
                    className="admin-btn-danger !h-10"
                    onClick={async () => {
                      if (!confirm('Remove item?')) return
                      await save({
                        ...content,
                        [key]: content[key].filter((x) => x.id !== item.id),
                      })
                    }}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  )
}

function ReviewsAdmin() {
  const content = useContentStore((s) => s.content)!
  const showToast = useUiStore((s) => s.showToast)

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl tracking-tight">Reviews</h2>
          <p className="mt-1 text-sm text-espresso/55">{content.reviews.length} reviews</p>
        </div>
        <button
          type="button"
          className="admin-btn-dark"
          onClick={async () => {
            await save({
              ...content,
              reviews: [
                ...content.reviews,
                {
                  id: `rv${Date.now()}`,
                  name: 'Customer',
                  city: 'City',
                  rating: 5,
                  text: 'Write review…',
                  sample: false,
                },
              ],
            })
            showToast('Review added')
          }}
        >
          Add review
        </button>
      </div>
      <ul className="space-y-3">
        {content.reviews.map((r, i) => (
          <li key={r.id} className="admin-card space-y-3 text-sm">
            <div className="flex flex-wrap gap-2">
              <input
                className="admin-input !mt-0 flex-1"
                value={r.name}
                onChange={async (e) => {
                  const reviews = [...content.reviews]
                  reviews[i] = { ...r, name: e.target.value }
                  await save({ ...content, reviews })
                }}
              />
              <input
                className="admin-input !mt-0 w-28"
                value={r.city}
                onChange={async (e) => {
                  const reviews = [...content.reviews]
                  reviews[i] = { ...r, city: e.target.value }
                  await save({ ...content, reviews })
                }}
              />
            </div>
            <textarea
              className="admin-input !mt-0 !h-auto py-3"
              rows={2}
              value={r.text}
              onChange={async (e) => {
                const reviews = [...content.reviews]
                reviews[i] = { ...r, text: e.target.value }
                await save({ ...content, reviews })
              }}
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="admin-btn-ghost !h-10"
                onClick={async () => {
                  const reviews = [...content.reviews]
                  reviews[i] = { ...r, hidden: !r.hidden }
                  await save({ ...content, reviews })
                }}
              >
                {r.hidden ? 'Show' : 'Hide'}
              </button>
              <button
                type="button"
                className="admin-btn-danger !h-10"
                onClick={async () => {
                  if (!confirm('Delete review?')) return
                  await save({
                    ...content,
                    reviews: content.reviews.filter((x) => x.id !== r.id),
                  })
                  showToast('Deleted')
                }}
              >
                Delete
              </button>
              {r.sample && (
                <span className="text-[10px] font-semibold tracking-[0.12em] text-espresso/45 uppercase">
                  Sample
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SettingsAdmin() {
  const content = useContentStore((s) => s.content)!
  const imageBlobs = useContentStore((s) => s.imageBlobs)
  const showToast = useUiStore((s) => s.showToast)
  const s = content.settings

  const patch = async (partial: Partial<typeof s>) => {
    await save({ ...content, settings: { ...s, ...partial } })
    showToast('Settings saved')
  }

  return (
    <div className="max-w-xl">
      <div className="mb-5">
        <h2 className="font-display text-2xl tracking-tight">Settings</h2>
        <p className="mt-1 text-sm text-espresso/55">Store contact, delivery and branding</p>
      </div>
      <div className="admin-card space-y-4">
        <label className="admin-label">
          Announcement
          <input
            className="admin-input"
            defaultValue={s.announcement}
            onBlur={(e) => void patch({ announcement: e.target.value })}
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="admin-label">
            Free delivery (Rs)
            <input
              type="number"
              className="admin-input"
              defaultValue={s.freeDeliveryAmount}
              onBlur={(e) => void patch({ freeDeliveryAmount: Number(e.target.value) })}
            />
          </label>
          <label className="admin-label">
            Delivery fee (Rs)
            <input
              type="number"
              className="admin-input"
              defaultValue={s.deliveryFee}
              onBlur={(e) => void patch({ deliveryFee: Number(e.target.value) })}
            />
          </label>
        </div>
        <label className="admin-label">
          WhatsApp (92…)
          <input
            className="admin-input"
            defaultValue={s.whatsapp}
            onBlur={(e) => void patch({ whatsapp: e.target.value })}
          />
        </label>
        <label className="admin-label">
          Email
          <input
            className="admin-input"
            defaultValue={s.email}
            onBlur={(e) => void patch({ email: e.target.value })}
          />
        </label>
        <label className="admin-label">
          Phone
          <input
            className="admin-input"
            defaultValue={s.phone}
            onBlur={(e) => void patch({ phone: e.target.value })}
          />
        </label>
        {(['instagram', 'facebook', 'tiktok'] as const).map((key) => (
          <label key={key} className="admin-label capitalize">
            {key}
            <input
              className="admin-input"
              defaultValue={s.social[key]}
              onBlur={(e) => void patch({ social: { ...s.social, [key]: e.target.value } })}
            />
          </label>
        ))}
        <label className="admin-btn-ghost mt-2 cursor-pointer">
          Upload logo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0]
              if (!f) return
              const blob = await compressImage(f, 600)
              const dataUrl = await blobToDataUrl(blob)
              const path = `/images/logo/custom-logo.webp`
              await save(
                { ...content, settings: { ...s, logoUrl: path } },
                { ...imageBlobs, [path]: dataUrl },
              )
              showToast('Logo updated')
            }}
          />
        </label>
      </div>
    </div>
  )
}

export function AdminPage() {
  const { ok, login, logout } = useAdminAuth()
  const load = useContentStore((s) => s.load)
  const loading = useContentStore((s) => s.loading)

  useEffect(() => {
    void load()
  }, [load])

  if (!ok) return <Login onLogin={login} />
  if (loading || !useContentStore.getState().content) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-ivory">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-sand border-t-wine" />
        <p className="text-xs tracking-wide text-espresso/55 uppercase">Loading store content…</p>
        <button type="button" className="text-sm font-semibold text-wine" onClick={() => void load()}>
          Retry
        </button>
      </div>
    )
  }
  return <AdminShell logout={logout} />
}
