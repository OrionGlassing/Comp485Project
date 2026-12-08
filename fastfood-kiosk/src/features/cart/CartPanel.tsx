import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag } from 'lucide-react'
import Button from '../../components/ui/Button'
import { itemCount } from '../../lib/pricing'
import { useKioskStore } from '../../store/kioskStore'
import CartLineRow from './CartLineRow'
import OrderTotals from './OrderTotals'
import s from './cart.module.css'

export default function CartPanel() {
  const cart = useKioskStore((st) => st.cart)
  const goToCheckout = useKioskStore((st) => st.goToCheckout)
  const count = itemCount(cart)

  // Scroll to the newest line whenever a line is added
  const listRef = useRef<HTMLUListElement>(null)
  const prevLines = useRef(cart.length)
  useEffect(() => {
    if (cart.length > prevLines.current) {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
    }
    prevLines.current = cart.length
  }, [cart.length])

  return (
    <aside className={s.panel}>
      <div className={s.header}>
        <h2 className={s.title}>Your order</h2>
        {/* key replays the bump whenever the count changes */}
        <motion.span
          key={count}
          className={s.countBadge}
          initial={{ scale: count ? 1.35 : 1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {count}
        </motion.span>
      </div>

      {cart.length === 0 ? (
        <div className={s.empty}>
          <ShoppingBag size={56} />
          <p>Your order is empty.<br />Tap an item to add it.</p>
        </div>
      ) : (
        <ul ref={listRef} className={s.lines}>
          <AnimatePresence initial={false}>
            {cart.map((line) => (
              // Height collapse on exit lets the lines below slide up naturally
              <motion.li
                key={line.lineId}
                className={s.lineWrap}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                <CartLineRow line={line} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <div className={s.footer}>
        <OrderTotals cart={cart} />
        <Button className={s.checkout} disabled={count === 0} onClick={goToCheckout}>Checkout</Button>
      </div>
    </aside>
  )
}
