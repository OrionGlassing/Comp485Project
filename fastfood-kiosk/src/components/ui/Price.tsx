import { formatPrice } from '../../lib/pricing'
import s from './ui.module.css'

export default function Price({ cents, className = '' }: { cents: number; className?: string }) {
  return <span className={`${s.price} ${className}`}>{formatPrice(cents)}</span>
}
