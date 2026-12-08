import { categories } from '../../data/categories'
import { itemsFor } from '../../data/menu'
import { useKioskStore } from '../../store/kioskStore'
import MenuCard from './MenuCard'
import s from './menu.module.css'

export default function MenuGrid() {
  const activeId = useKioskStore((st) => st.activeCategoryId)
  const category = categories.find((c) => c.id === activeId)!

  // key resets scroll and replays the card fade-in on every tab change
  return (
    <section key={activeId} className={s.gridArea}>
      <h1 className={s.gridTitle}>{category.label}</h1>
      <div className={s.grid}>
        {itemsFor(category).map((item, i) => (
          <MenuCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}
