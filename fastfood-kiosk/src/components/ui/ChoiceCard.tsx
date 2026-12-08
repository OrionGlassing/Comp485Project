import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import s from './ui.module.css'

type Props = {
  title: string
  subtitle?: string
  icon?: ReactNode
  selected: boolean
  onClick: () => void
}

export default function ChoiceCard({ title, subtitle, icon, selected, onClick }: Props) {
  return (
    <motion.button
      className={`${s.choice} ${selected ? s.choiceSelected : ''}`}
      aria-pressed={selected}
      animate={{ scale: selected ? 1.03 : 1 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
    >
      {icon}
      <span className={s.choiceTitle}>{title}</span>
      {subtitle && <span className={s.choiceSubtitle}>{subtitle}</span>}
    </motion.button>
  )
}
