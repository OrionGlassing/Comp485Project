import { motion } from 'motion/react'
import { categories } from '../../data/categories'
import { useKioskStore } from '../../store/kioskStore'
import s from './menu.module.css'

const TAB_STEP = 80 + 8 // tab height + gap, keep in sync with .tab in menu.module.css

export default function CategoryRail() {
  const activeId = useKioskStore((st) => st.activeCategoryId)
  const selectCategory = useKioskStore((st) => st.selectCategory)
  const activeIndex = categories.findIndex((c) => c.id === activeId)

  return (
    <nav className={s.rail}>
      <motion.span
        className={s.railHighlight}
        animate={{ y: activeIndex * TAB_STEP }}
        transition={{ type: 'spring', duration: 0.35, bounce: 0.2 }}
      />
      {categories.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`${s.tab} ${id === activeId ? s.tabActive : ''}`}
          aria-pressed={id === activeId}
          onClick={() => selectCategory(id)}
        >
          <Icon size={28} />
          {label}
        </button>
      ))}
    </nav>
  )
}
