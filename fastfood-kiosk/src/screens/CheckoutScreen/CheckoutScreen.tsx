import { useState } from 'react'
import { ArrowLeft, CreditCard, ShoppingBag, Smartphone, Store, Utensils } from 'lucide-react'
import type { OrderType, PaymentMethod } from '../../types'
import Button from '../../components/ui/Button'
import ChoiceCard from '../../components/ui/ChoiceCard'
import Logo from '../../components/ui/Logo'
import CancelOrderButton from '../../features/cart/CancelOrderButton'
import CartLineRow from '../../features/cart/CartLineRow'
import OrderTotals from '../../features/cart/OrderTotals'
import PaymentProcessing from '../../features/checkout/PaymentProcessing'
import { formatPrice, itemCount, total } from '../../lib/pricing'
import { useKioskStore } from '../../store/kioskStore'
import s from './CheckoutScreen.module.css'

const orderTypes: { id: OrderType; title: string; icon: typeof Utensils }[] = [
  { id: 'dine-in', title: 'Dine in', icon: Utensils },
  { id: 'take-out', title: 'Take out', icon: ShoppingBag },
]

const paymentMethods: { id: PaymentMethod; title: string; subtitle: string; icon: typeof Utensils }[] = [
  { id: 'card', title: 'Card', subtitle: 'Tap or insert', icon: CreditCard },
  { id: 'mobile', title: 'Mobile pay', subtitle: 'Phone or watch', icon: Smartphone },
  { id: 'counter', title: 'Pay at counter', subtitle: 'Cash or card', icon: Store },
]

export default function CheckoutScreen() {
  const cart = useKioskStore((st) => st.cart)
  const orderType = useKioskStore((st) => st.orderType)
  const paymentMethod = useKioskStore((st) => st.paymentMethod)
  const { goToMenu, setOrderType, setPaymentMethod, placeOrder } = useKioskStore.getState()
  const [processing, setProcessing] = useState(false)

  const count = itemCount(cart)
  const canPay = orderType !== null && paymentMethod !== null

  const pay = () => (paymentMethod === 'counter' ? placeOrder() : setProcessing(true))

  return (
    <div className={s.screen}>
      <header className={s.header}>
        <Button variant="dark" onClick={goToMenu}>
          <ArrowLeft size={24} /> Back to menu
        </Button>
        <Logo height={48} />
      </header>

      <div className={s.body}>
        <section className={s.review}>
          <h2 className={s.sectionTitle}>Review Order · {count} {count === 1 ? 'item' : 'items'}</h2>
          <ul className={s.lines}>
            {cart.map((line) => (
              <li key={line.lineId}><CartLineRow line={line} /></li>
            ))}
          </ul>
          <div className={s.reviewTotals}>
            <OrderTotals cart={cart} />
          </div>
        </section>

        <section className={s.choices}>
          <h2 className={s.sectionTitle}>1. Where will you eat?</h2>
          <div className={s.orderTypes}>
            {orderTypes.map(({ id, title, icon: Icon }) => (
              <ChoiceCard key={id} title={title} icon={<Icon size={40} />} selected={orderType === id} onClick={() => setOrderType(id)} />
            ))}
          </div>

          <h2 className={s.sectionTitle}>2. How would you like to pay?</h2>
          <div className={s.payments}>
            {paymentMethods.map(({ id, title, subtitle, icon: Icon }) => (
              <ChoiceCard key={id} title={title} subtitle={subtitle} icon={<Icon size={40} />} selected={paymentMethod === id} onClick={() => setPaymentMethod(id)} />
            ))}
          </div>

          <div className={s.actions}>
            <CancelOrderButton variant="secondary" className={s.cancel} />
            <Button className={s.pay} disabled={!canPay} onClick={pay}>
              {paymentMethod === 'counter' ? 'Place order' : `Pay ${formatPrice(total(cart))}`}
            </Button>
          </div>
        </section>
      </div>

      {processing && <PaymentProcessing method={paymentMethod} onDone={placeOrder} />}
    </div>
  )
}
