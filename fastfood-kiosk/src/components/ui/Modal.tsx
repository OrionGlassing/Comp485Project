import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import s from './ui.module.css'

type Props = {
  open: boolean
  onClose: () => void
  children: ReactNode
  className?: string
}

const shown = { opacity: 1, scale: 1, y: 0 }
const hidden = { opacity: 0, scale: 0.94, y: 24 }

// Renders into #stage so the modal scales with the kiosk.
// Stays mounted until the close animation finishes, then unmounts.
export default function Modal({ open, onClose, children, className = '' }: Props) {
  const [mounted, setMounted] = useState(open)
  if (open && !mounted) setMounted(true)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      opener?.focus() // return focus to whatever opened the modal
    }
  }, [open, onClose])

  const stage = document.getElementById('stage')
  if (!mounted || !stage) return null

  return createPortal(
    <motion.div
      className={s.backdrop}
      style={{ pointerEvents: open ? 'auto' : 'none' }}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: open ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      onAnimationComplete={() => !open && setMounted(false)}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        className={`${s.panel} ${className}`}
        onClick={(e) => e.stopPropagation()}
        initial={hidden}
        animate={open ? shown : hidden}
        transition={{ type: 'spring', duration: 0.35, bounce: 0.15 }}
      >
        {children}
      </motion.div>
    </motion.div>,
    stage,
  )
}
