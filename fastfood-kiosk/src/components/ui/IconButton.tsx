import type { ButtonHTMLAttributes } from 'react'
import s from './ui.module.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  primary?: boolean
}

export default function IconButton({ label, primary, className = '', ...props }: Props) {
  return (
    <button
      aria-label={label}
      className={`${s.iconButton} ${primary ? s.iconPrimary : ''} ${className}`}
      {...props}
    />
  )
}
