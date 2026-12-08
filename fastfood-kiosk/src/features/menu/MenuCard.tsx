import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Plus } from 'lucide-react'
import type { MenuItem } from '../../types'
import Badge from '../../components/ui/Badge'
import IconButton from '../../components/ui/IconButton'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Price from '../../components/ui/Price'
import { menuImage } from '../../lib/assets'
import { isSandwich } from '../../data/menu'
import { defaultSelections } from '../../lib/pricing'
import { useKioskStore } from '../../store/kioskStore'
import s from './menu.module.css'

function badgeFor(item: MenuItem) {
  if (item.tags.includes('deal')) return <Badge color="success">Deal</Badge>
  if (item.tags.includes('popular')) return <Badge>Popular</Badge>
  if (item.tags.includes('new')) return <Badge color="primary">New</Badge>
  return null
}

export default function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const openItem = useKioskStore((st) => st.openItem)
  const addToCart = useKioskStore((st) => st.addToCart)

  const [added, setAdded] = useState(false)

  const onAdd = () => {
    if (isSandwich(item)) return openItem(item.id)
    addToCart(item.id, defaultSelections(item))
    setAdded(true)
    setTimeout(() => setAdded(false), 600)
  }

  return (
    <motion.div
      className={s.card}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
    >
      <motion.button className={s.cardBody} onClick={() => openItem(item.id)} whileTap={{ scale: 0.97 }} transition={{ duration: 0.1 }}>
        <span className={s.cardImage}>
          <ImageWithFallback src={menuImage(item.id)} alt={item.name} />
          <span className={s.cardBadge}>{badgeFor(item)}</span>
        </span>
        <span className={s.cardText}>
          <span className={s.cardName}>{item.name}</span>
          <span className={s.cardDesc}>{item.description}</span>
          <span className={s.cardPriceRow}><Price cents={item.basePrice} /></span>
        </span>
      </motion.button>
      <IconButton label={`Add ${item.name}`} primary className={`${s.cardAdd} ${added ? s.cardAdded : ''}`} onClick={onAdd}>
        {added ? <Check size={28} strokeWidth={3} /> : <Plus size={28} />}
      </IconButton>
    </motion.div>
  )
}
