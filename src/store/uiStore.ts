import { create } from 'zustand'

interface UiState {
  mobileNav: boolean
  searchOpen: boolean
  storyIndex: number | null
  toast: { message: string; type: 'success' | 'error' } | null
  setMobileNav: (v: boolean) => void
  setSearchOpen: (v: boolean) => void
  setStoryIndex: (v: number | null) => void
  showToast: (message: string, type?: 'success' | 'error') => void
  clearToast: () => void
}

export const useUiStore = create<UiState>((set) => ({
  mobileNav: false,
  searchOpen: false,
  storyIndex: null,
  toast: null,
  setMobileNav: (v) => set({ mobileNav: v }),
  setSearchOpen: (v) => set({ searchOpen: v }),
  setStoryIndex: (v) => set({ storyIndex: v }),
  showToast: (message, type = 'success') => {
    set({ toast: { message, type } })
    setTimeout(() => set({ toast: null }), 2800)
  },
  clearToast: () => set({ toast: null }),
}))
