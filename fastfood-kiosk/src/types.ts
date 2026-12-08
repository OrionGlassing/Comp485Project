import type { LucideIcon } from 'lucide-react'

export type Tag = 'popular' | 'deal' | 'new' | 'spicy' | 'vegetarian'

export type Category = {
  id: string
  label: string
  icon: LucideIcon
  kind: 'filter' | 'category' // filter = matches a tag, category = matches categoryId
}

export type OptionChoice = {
  id: string
  label: string
  priceDelta: number // cents
  isDefault?: boolean
}

export type OptionGroup = {
  id: string
  label: string
  selection: 'single' | 'multiple'
  choices: OptionChoice[]
}

export type MenuItem = {
  id: string // also the image name: public/images/menu/<id>.webp
  name: string
  description: string
  categoryId: string
  basePrice: number // cents
  calories: number
  tags: Tag[]
  optionGroups: OptionGroup[]
}

// group id -> chosen choice ids
export type Selections = Record<string, string[]>

export type CartLine = {
  lineId: string
  itemId: string
  quantity: number
  selections: Selections
  unitPrice: number // cents, base + option deltas
}

export type OrderType = 'dine-in' | 'take-out'
export type PaymentMethod = 'card' | 'mobile' | 'counter'
