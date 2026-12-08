import { Minus, Plus, Trash2 } from 'lucide-react'
import IconButton from './IconButton'
import s from './ui.module.css'

type Props = {
  value: number
  onChange: (value: number) => void
  canRemove?: boolean // shows a trash icon at 1; pressing it sends 0
}

export default function QuantityStepper({ value, onChange, canRemove }: Props) {
  const showTrash = canRemove && value === 1
  return (
    <div className={s.stepper}>
      <IconButton
        label={showTrash ? 'Remove' : 'Decrease'}
        className={showTrash ? s.trash : ''}
        disabled={!canRemove && value <= 1}
        onClick={() => onChange(value - 1)}
      >
        {showTrash ? <Trash2 size={24} /> : <Minus size={24} />}
      </IconButton>
      <span className={s.stepperValue}>{value}</span>
      <IconButton label="Increase" onClick={() => onChange(value + 1)}>
        <Plus size={24} />
      </IconButton>
    </div>
  )
}
