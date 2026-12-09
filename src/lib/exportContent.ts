import JSZip from 'jszip'
import type { SiteContent } from '@/types'

function dataUrlToUint8(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1]
  const bin = atob(base64)
  const arr = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
  return arr
}

export async function exportSiteZip(
  content: SiteContent,
  imageBlobs: Record<string, string>,
): Promise<void> {
  const zip = new JSZip()
  const next = structuredClone(content)
  next.settings.contentVersion = (next.settings.contentVersion || 1) + 1

  const images = zip.folder('images')!

  // Fetch existing public images referenced in content and include them
  const paths = new Set<string>()
  const collect = (p?: string) => {
    if (p && p.startsWith('/images/')) paths.add(p)
  }

  next.products.forEach((p) =>
    p.colors.forEach((c) => c.images.forEach(collect)),
  )
  next.heroSlides.forEach((h) => {
    collect(h.imageDesktop)
    collect(h.imageMobile)
  })
  next.stories.forEach((s) => {
    collect(s.cover)
    collect(s.media)
  })
  next.reels.forEach((r) => {
    collect(r.poster)
    collect(r.video)
  })
  next.collectionTiles.forEach((t) => collect(t.image))
  collect(next.settings.logoUrl)
  collect(next.settings.logoDarkUrl)

  for (const path of paths) {
    const rel = path.replace(/^\//, '')
    if (imageBlobs[path]) {
      const data = dataUrlToUint8(imageBlobs[path])
      const ext = imageBlobs[path].includes('image/webp') ? 'webp' : path.split('.').pop() || 'webp'
      // Keep original path name but write blob bytes
      const folderPath = rel.split('/').slice(1).join('/')
      images.file(folderPath, data)
      // If uploaded as data URL with different extension, rewrite path in content to .webp when needed
      if (!path.endsWith(`.${ext}`) && ext === 'webp') {
        // keep path as-is; bytes still work if extension mismatches for static hosts sometimes — rewrite to webp path
        const newPath = path.replace(/\.[^.]+$/, '.webp')
        const newRel = newPath.replace(/^\/images\//, '')
        images.file(newRel, data)
        rewritePath(next, path, newPath)
      }
    } else {
      try {
        const res = await fetch(path)
        if (res.ok) {
          const buf = await res.arrayBuffer()
          images.file(rel.replace(/^images\//, ''), buf)
        }
      } catch {
        /* skip missing */
      }
    }
  }

  // Also write any blob keys not already in paths
  for (const [path, dataUrl] of Object.entries(imageBlobs)) {
    if (!path.startsWith('/images/')) continue
    const rel = path.replace(/^\/images\//, '')
    images.file(rel, dataUrlToUint8(dataUrl))
  }

  zip.file('content.json', JSON.stringify(next, null, 2))

  const blob = await zip.generateAsync({ type: 'blob' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `ourfootwear-content-v${next.settings.contentVersion}.zip`
  a.click()
  URL.revokeObjectURL(a.href)
}

function rewritePath(content: SiteContent, from: string, to: string) {
  const walk = (obj: unknown): void => {
    if (!obj || typeof obj !== 'object') return
    if (Array.isArray(obj)) {
      obj.forEach(walk)
      return
    }
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'string' && v === from) (obj as Record<string, unknown>)[k] = to
      else walk(v)
    }
  }
  walk(content)
}

export async function importSiteZip(file: File): Promise<{
  content: SiteContent
  imageBlobs: Record<string, string>
}> {
  const zip = await JSZip.loadAsync(file)
  const contentFile = zip.file('content.json')
  if (!contentFile) throw new Error('ZIP must include content.json')
  const content = JSON.parse(await contentFile.async('string')) as SiteContent
  const imageBlobs: Record<string, string> = {}

  const files = Object.keys(zip.files).filter((n) => n.startsWith('images/') && !zip.files[n].dir)
  await Promise.all(
    files.map(async (name) => {
      const f = zip.file(name)
      if (!f) return
      const base64 = await f.async('base64')
      const ext = name.split('.').pop()?.toLowerCase()
      const mime =
        ext === 'png'
          ? 'image/png'
          : ext === 'webp'
            ? 'image/webp'
            : ext === 'svg'
              ? 'image/svg+xml'
              : 'image/jpeg'
      imageBlobs[`/${name}`] = `data:${mime};base64,${base64}`
    }),
  )

  return { content, imageBlobs }
}
