import type { CartLine } from '../../types'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import Price from '../../components/ui/Price'
import QuantityStepper from '../../components/ui/QuantityStepper'
import { getItem } from '../../data/menu'
import { menuImage } from '../../lib/assets'
import { lineTotal } from '../../lib/pricing'
import { useKioskStore } from '../../store/kioskStore'
import s from './cart.module.css'

export default function CartLineRow({ line }: { line: CartLine }) {
  const updateQuantity = useKioskStore((st) => st.updateQuantity)
  const item = getItem(line.itemId)

  // Labels of every chosen option, in menu order
  const options = item.optionGroups
    .flatMap((g) => g.choices.filter((c) => line.selections[g.id]?.includes(c.id)))
    .map((c) => c.label)
    .join(', ')

  return (
    <div className={s.line}>
      <div className={s.lineThumb}>
        <ImageWithFallback src={menuImage(item.id)} alt="" />
      </div>
      <div className={s.lineInfo}>
        <div className={s.lineTop}>
          <span className={s.lineName}>{item.name}</span>
          <Price cents={lineTotal(line)} />
        </div>
        {options && <span className={s.lineOptions}>{options}</span>}
        <div className={s.lineStepper}>
          <QuantityStepper value={line.quantity} onChange={(q) => updateQuantity(line.lineId, q)} canRemove />
        </div>
      </div>
    </div>
  )
}
