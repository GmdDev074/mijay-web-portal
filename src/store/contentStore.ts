import { create } from 'zustand'
import type { SiteContent } from '@/types'
import { idbGet, idbDelete, idbSet } from '@/lib/idb'
import { DRAFT_KEY } from '@/config'

interface DraftPayload {
  content: SiteContent
  publishedVersion: number
  updatedAt: string
  imageBlobs?: Record<string, string>
}

interface ContentState {
  content: SiteContent | null
  loading: boolean
  isDraft: boolean
  error: string | null
  load: () => Promise<void>
  setDraft: (content: SiteContent, imageBlobs?: Record<string, string>) => Promise<void>
  resetToPublished: () => Promise<void>
  getImageSrc: (path: string) => string
  imageBlobs: Record<string, string>
}

export const useContentStore = create<ContentState>((set, get) => ({
  content: null,
  loading: true,
  isDraft: false,
  error: null,
  imageBlobs: {},

  load: async () => {
    set({ loading: true, error: null })
    try {
      const res = await fetch('/content.json', { cache: 'no-cache' })
      if (!res.ok) throw new Error('Failed to load content')
      const published = (await res.json()) as SiteContent

      let draft: DraftPayload | undefined
      try {
        draft = await Promise.race([
          idbGet<DraftPayload>(DRAFT_KEY),
          new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), 1500)),
        ])
      } catch {
        draft = undefined
      }

      if (
        draft &&
        draft.publishedVersion === published.settings.contentVersion
      ) {
        set({
          content: draft.content,
          imageBlobs: draft.imageBlobs || {},
          isDraft: true,
          loading: false,
        })
      } else {
        if (draft && draft.publishedVersion !== published.settings.contentVersion) {
          try {
            await idbDelete(DRAFT_KEY)
          } catch {
            /* ignore */
          }
        }
        set({
          content: published,
          imageBlobs: {},
          isDraft: false,
          loading: false,
        })
      }
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : 'Load failed',
        loading: false,
      })
    }
  },

  setDraft: async (content, imageBlobs) => {
    const blobs = imageBlobs ?? get().imageBlobs
    const publishedVersion = content.settings.contentVersion
    await idbSet(DRAFT_KEY, {
      content,
      publishedVersion,
      updatedAt: new Date().toISOString(),
      imageBlobs: blobs,
    } satisfies DraftPayload)
    set({ content, imageBlobs: blobs, isDraft: true })
  },

  resetToPublished: async () => {
    await idbDelete(DRAFT_KEY)
    const res = await fetch('/content.json', { cache: 'no-cache' })
    const published = (await res.json()) as SiteContent
    set({ content: published, imageBlobs: {}, isDraft: false })
  },

  getImageSrc: (path: string) => {
    const blobs = get().imageBlobs
    if (blobs[path]) return blobs[path]
    return path
  },
}))
