import { Check } from 'lucide-react'
import type { OptionGroup as Group } from '../../types'
import { formatPrice } from '../../lib/pricing'
import s from './menu.module.css'

type Props = {
  group: Group
  selected: string[]
  onChange: (ids: string[]) => void
}

export default function OptionGroup({ group, selected, onChange }: Props) {
  const isSingle = group.selection === 'single'

  const toggle = (id: string) => {
    if (isSingle) return onChange([id])
    if (selected.includes(id)) return onChange(selected.filter((x) => x !== id))
    onChange([...selected, id])
  }

  return (
    <fieldset className={s.group}>
      <legend className={s.groupLabel}>{group.label}</legend>
      <div className={s.chips}>
        {group.choices.map((c) => {
          const on = selected.includes(c.id)
          return (
            <button
              key={c.id}
              className={`${s.chip} ${on ? s.chipOn : ''}`}
              role={isSingle ? 'radio' : 'checkbox'}
              aria-checked={on}
              onClick={() => toggle(c.id)}
            >
              {!isSingle && <span className={s.checkbox}>{on && <Check size={16} strokeWidth={3} />}</span>}
              {c.label}
              {c.priceDelta > 0 && <span className={s.chipPrice}>+{formatPrice(c.priceDelta)}</span>}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
