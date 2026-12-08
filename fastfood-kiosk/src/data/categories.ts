import { Cookie, CupSoda, Flame, LayoutGrid, Leaf, Sandwich, Snowflake, Soup, Tag } from 'lucide-react'
import type { Category } from '../types'

// Lucide icons are the fallback until category images exist
export const categories: Category[] = [
  { id: 'all', label: 'All', icon: LayoutGrid, kind: 'filter' },
  { id: 'popular', label: 'Popular', icon: Flame, kind: 'filter' },
  { id: 'deal', label: 'Deals', icon: Tag, kind: 'filter' },
  { id: 'hot-subs', label: 'Hot Subs', icon: Sandwich, kind: 'category' },
  { id: 'cold-subs', label: 'Cold Subs', icon: Snowflake, kind: 'category' },
  { id: 'vegetarian', label: 'Vegetarian', icon: Leaf, kind: 'category' },
  { id: 'sides', label: 'Sides', icon: Soup, kind: 'category' },
  { id: 'drinks', label: 'Drinks', icon: CupSoda, kind: 'category' },
  { id: 'desserts', label: 'Desserts', icon: Cookie, kind: 'category' },
]
