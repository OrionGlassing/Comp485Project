import type { CartLine } from '../../types'
import { formatPrice, subtotal, tax, total, TAX_RATE } from '../../lib/pricing'
import s from './cart.module.css'

export default function OrderTotals({ cart }: { cart: CartLine[] }) {
  return (
    <dl className={s.totals}>
      <div className={s.totalRow}>
        <dt>Subtotal</dt>
        <dd>{formatPrice(subtotal(cart))}</dd>
      </div>
      <div className={s.totalRow}>
        <dt>Tax ({(TAX_RATE * 100).toFixed(2)}%)</dt>
        <dd>{formatPrice(tax(cart))}</dd>
      </div>
      <div className={`${s.totalRow} ${s.grandTotal}`}>
        <dt>Total</dt>
        <dd>{formatPrice(total(cart))}</dd>
      </div>
    </dl>
  )
}
