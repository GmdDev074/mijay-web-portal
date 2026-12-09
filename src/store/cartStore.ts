import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  productId: string
  slug: string
  name: string
  price: number
  image: string
  color: string
  size: number
  qty: number
}

interface CartState {
  items: CartItem[]
  open: boolean
  setOpen: (v: boolean) => void
  add: (item: Omit<CartItem, 'qty'>, qty?: number) => void
  remove: (productId: string, color: string, size: number) => void
  updateQty: (productId: string, color: string, size: number, qty: number) => void
  clear: () => void
  count: () => number
  subtotal: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      open: false,
      setOpen: (v) => set({ open: v }),
      add: (item, qty = 1) => {
        const items = [...get().items]
        const idx = items.findIndex(
          (i) =>
            i.productId === item.productId &&
            i.color === item.color &&
            i.size === item.size,
        )
        if (idx >= 0) items[idx] = { ...items[idx], qty: items[idx].qty + qty }
        else items.push({ ...item, qty })
        set({ items, open: true })
      },
      remove: (productId, color, size) =>
        set({
          items: get().items.filter(
            (i) => !(i.productId === productId && i.color === color && i.size === size),
          ),
        }),
      updateQty: (productId, color, size, qty) => {
        if (qty < 1) {
          get().remove(productId, color, size)
          return
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId && i.color === color && i.size === size
              ? { ...i, qty }
              : i,
          ),
        })
      },
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((s, i) => s + i.qty, 0),
      subtotal: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),
    }),
    { name: 'of_cart' },
  ),
)
