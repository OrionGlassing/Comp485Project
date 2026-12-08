import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { CreditCard, Smartphone } from 'lucide-react'
import type { PaymentMethod } from '../../types'
import Modal from '../../components/ui/Modal'
import s from './checkout.module.css'

type Props = {
  method: PaymentMethod | null
  onDone: () => void
}

// Simulated payment: a prompt, then "Processing…", about 2 s in total
export default function PaymentProcessing({ method, onDone }: Props) {
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setProcessing(true), 1200)
    const t2 = setTimeout(onDone, 2200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [onDone])

  const Icon = method === 'card' ? CreditCard : Smartphone
  const prompt = method === 'card' ? 'Tap, insert or swipe your card' : 'Hold your phone near the reader'

  return (
    <Modal open onClose={() => {}} className={s.processing}>
      <motion.div
        className={s.processingIcon}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Icon size={64} />
      </motion.div>
      <p className={s.processingText}>{processing ? 'Processing…' : prompt}</p>
    </Modal>
  )
}
