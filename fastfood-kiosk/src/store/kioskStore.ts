import { create } from 'zustand'
import type { CartLine, OrderType, PaymentMethod, Selections } from '../types'
import { getItem } from '../data/menu'
import { unitPrice } from '../lib/pricing'

export type Screen = 'welcome' | 'menu' | 'checkout' | 'confirmation'

type KioskState = {
  screen: Screen
  activeCategoryId: string
  openItemId: string | null
  cart: CartLine[]
  orderType: OrderType | null
  paymentMethod: PaymentMethod | null
  orderNumber: number | null
  selectCategory: (id: string) => void
  openItem: (id: string) => void
  closeItem: () => void
  startOrder: () => void
  goToMenu: () => void
  goToCheckout: () => void
  setOrderType: (type: OrderType) => void
  setPaymentMethod: (method: PaymentMethod) => void
  placeOrder: () => void
  resetSession: () => void
  addToCart: (itemId: string, selections: Selections, quantity?: number) => void
  updateQuantity: (lineId: string, quantity: number) => void
}

const initialSession = {
  screen: 'welcome' as Screen,
  activeCategoryId: 'all',
  openItemId: null,
  cart: [] as CartLine[],
  orderType: null,
  paymentMethod: null,
  orderNumber: null,
}

// Order-independent key so identical choices merge into one line
const selectionKey = (selections: Selections) =>
  JSON.stringify(Object.keys(selections).sort().map((g) => [g, [...selections[g]].sort()]))

export const useKioskStore = create<KioskState>()((set) => ({
  ...initialSession,
  selectCategory: (id) => set({ activeCategoryId: id }),
  openItem: (id) => set({ openItemId: id }),
  closeItem: () => set({ openItemId: null }),
  startOrder: () => set({ ...initialSession, screen: 'menu' }),
  goToMenu: () => set({ screen: 'menu' }),
  goToCheckout: () => set({ screen: 'checkout' }),
  setOrderType: (orderType) => set({ orderType }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  placeOrder: () => set({ screen: 'confirmation', orderNumber: 100 + Math.floor(Math.random() * 900) }),
  resetSession: () => set(initialSession),

  addToCart: (itemId, selections, quantity = 1) =>
    set(({ cart }) => {
      const key = selectionKey(selections)
      const match = cart.find((l) => l.itemId === itemId && selectionKey(l.selections) === key)
      if (match) {
        return { cart: cart.map((l) => (l === match ? { ...l, quantity: l.quantity + quantity } : l)) }
      }
      const line: CartLine = {
        lineId: crypto.randomUUID(),
        itemId,
        quantity,
        selections,
        unitPrice: unitPrice(getItem(itemId), selections),
      }
      return { cart: [...cart, line] }
    }),

  // Quantity 0 removes the line; emptying the cart at checkout returns to the menu
  updateQuantity: (lineId, quantity) =>
    set(({ cart, screen }) => {
      const next = quantity <= 0
        ? cart.filter((l) => l.lineId !== lineId)
        : cart.map((l) => (l.lineId === lineId ? { ...l, quantity } : l))
      return { cart: next, screen: screen === 'checkout' && next.length === 0 ? 'menu' : screen }
    }),
}))
