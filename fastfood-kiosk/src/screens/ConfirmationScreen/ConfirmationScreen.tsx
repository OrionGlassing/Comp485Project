import { useState } from 'react'
import { motion } from 'motion/react'
import Button from '../../components/ui/Button'
import Logo from '../../components/ui/Logo'
import { useCountdown } from '../../hooks/useCountdown'
import { formatPrice, itemCount, total } from '../../lib/pricing'
import { useKioskStore } from '../../store/kioskStore'
import s from './ConfirmationScreen.module.css'

const RESET_SECONDS = 15
const RING_R = 34
const RING_C = 2 * Math.PI * RING_R

const orderTypeText = {
  'dine-in': "Dine in: we'll bring it to you",
  'take-out': 'Take out: listen for your number',
}

const paymentText = {
  card: 'Paid by card',
  mobile: 'Paid with mobile pay',
  counter: 'Please pay at the counter to complete your order.',
}

export default function ConfirmationScreen() {
  const resetSession = useKioskStore((st) => st.resetSession)
  // Snapshot so the details stay visible while the screen fades out after a reset
  const [order] = useState(() => useKioskStore.getState())
  const secondsLeft = useCountdown(RESET_SECONDS, resetSession)
  const count = itemCount(order.cart)

  return (
    <div className={s.screen}>
      <div className={s.logo}><Logo height={56} /></div>

      <div className={s.content}>
        <svg className={s.check} viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="56" className={s.checkCircle} />
          <motion.path
            d="M36 62 L53 78 L85 44"
            className={s.checkMark}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          />
        </svg>

        <h1 className={s.thanks}>Thank you! Your order is in.</h1>
        <motion.p
          className={s.orderNumber}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.4, delay: 0.5 }}
        >
          Order #{order.orderNumber}
        </motion.p>

        <div className={s.details}>
          {order.orderType && <p className={s.detailMain}>{orderTypeText[order.orderType]}</p>}
          {order.paymentMethod && <p>{paymentText[order.paymentMethod]}</p>}
          <p className={s.detailMuted}>
            {count} {count === 1 ? 'item' : 'items'} · {formatPrice(total(order.cart))}
          </p>
        </div>

        <div className={s.exit}>
          <Button onClick={resetSession}>Start new order</Button>
          <div className={s.ring} aria-label={`Starting over in ${secondsLeft} seconds`}>
            <svg viewBox="0 0 80 80">
              <circle cx="40" cy="40" r={RING_R} className={s.ringTrack} />
              <circle
                cx="40" cy="40" r={RING_R}
                className={s.ringProgress}
                style={{ strokeDasharray: RING_C, animationDuration: `${RESET_SECONDS}s` }}
              />
            </svg>
            <span className={s.ringNumber}>{secondsLeft}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
