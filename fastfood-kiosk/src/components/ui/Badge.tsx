import type { ReactNode } from 'react'
import s from './ui.module.css'

const colors = { accent: '', primary: s.badgePrimary, success: s.badgeSuccess }

export default function Badge({ children, color = 'accent' }: { children: ReactNode; color?: keyof typeof colors }) {
  return <span className={`${s.badge} ${colors[color]}`}>{children}</span>
}
