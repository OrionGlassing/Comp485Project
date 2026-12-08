import type { ButtonHTMLAttributes } from 'react'
import s from './ui.module.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'dark'
}

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  return <button className={`${s.button} ${s[variant]} ${className}`} {...props} />
}
