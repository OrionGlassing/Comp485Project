import { useState } from 'react'
import { X } from 'lucide-react'
import type { MenuItem } from '../../types'
import Button from '../../components/ui/Button'
import IconButton from '../../components/ui/IconButton'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Modal from '../../components/ui/Modal'
import QuantityStepper from '../../components/ui/QuantityStepper'
import { getItem } from '../../data/menu'
import { menuImage } from '../../lib/assets'
import { defaultSelections, formatPrice, unitPrice } from '../../lib/pricing'
import { useKioskStore } from '../../store/kioskStore'
import OptionGroup from './OptionGroup'
import s from './menu.module.css'

export default function ItemDetailModal() {
  const openItemId = useKioskStore((st) => st.openItemId)
  const closeItem = useKioskStore((st) => st.closeItem)
  // Remember the last item so its content stays visible during the close animation
  const [shownId, setShownId] = useState(openItemId)
  if (openItemId && openItemId !== shownId) setShownId(openItemId)
  const item = shownId ? getItem(shownId) : null

  return (
    <Modal open={!!openItemId} onClose={closeItem} className={s.detail}>
      {item && <ItemDetails key={item.id} item={item} onClose={closeItem} />}
    </Modal>
  )
}

function ItemDetails({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const addToCart = useKioskStore((st) => st.addToCart)
  const [selections, setSelections] = useState(() => defaultSelections(item))
  const [quantity, setQuantity] = useState(1)

  const price = unitPrice(item, selections) * quantity

  const add = () => {
    addToCart(item.id, selections, quantity)
    onClose()
  }

  return (
    <div className={s.detailLayout}>
      <div className={s.detailInfo}>
        <div className={s.detailImage}>
          <ImageWithFallback src={menuImage(item.id)} alt={item.name} />
        </div>
        <h2 className={s.detailName}>{item.name}</h2>
        <p>{item.description}</p>
        <p className={s.detailCalories}>{item.calories} cal</p>
      </div>

      <div className={s.detailOptions}>
        <div className={s.detailHeader}>
          <h3 className={s.detailHeading}>Make it yours</h3>
          <IconButton label="Close" onClick={onClose}><X size={28} /></IconButton>
        </div>

        <div className={s.detailGroups}>
          {item.optionGroups.length === 0 && <p className={s.detailCalories}>No options for this item.</p>}
          {item.optionGroups.map((g) => (
            <OptionGroup
              key={g.id}
              group={g}
              selected={selections[g.id] ?? []}
              onChange={(ids) => setSelections({ ...selections, [g.id]: ids })}
            />
          ))}
        </div>

        <div className={s.detailFooter}>
          <div className={s.detailActions}>
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <Button className={s.detailAdd} onClick={add}>
              Add to order · {formatPrice(price)}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
