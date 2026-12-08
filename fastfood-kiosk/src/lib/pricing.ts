import type { CartLine, MenuItem, Selections } from '../types'

export const TAX_RATE = 0.0825

export const formatPrice = (cents: number) => `$${(cents / 100).toFixed(2)}`

export const defaultSelections = (item: MenuItem): Selections =>
  Object.fromEntries(
    item.optionGroups.map((g) => [g.id, g.choices.filter((c) => c.isDefault).map((c) => c.id)]),
  )

export const unitPrice = (item: MenuItem, selections: Selections) =>
  item.optionGroups.reduce((sum, g) => {
    const chosen = selections[g.id] ?? []
    return sum + g.choices.filter((c) => chosen.includes(c.id)).reduce((s, c) => s + c.priceDelta, 0)
  }, item.basePrice)

export const lineTotal = (line: CartLine) => line.unitPrice * line.quantity
export const itemCount = (cart: CartLine[]) => cart.reduce((n, l) => n + l.quantity, 0)
export const subtotal = (cart: CartLine[]) => cart.reduce((sum, l) => sum + lineTotal(l), 0)
export const tax = (cart: CartLine[]) => Math.round(subtotal(cart) * TAX_RATE)
export const total = (cart: CartLine[]) => subtotal(cart) + tax(cart)
