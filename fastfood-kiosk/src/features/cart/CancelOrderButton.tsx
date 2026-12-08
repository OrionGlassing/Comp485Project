import { useState } from 'react'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { useKioskStore } from '../../store/kioskStore'

type Props = {
  variant?: 'ghost' | 'secondary'
  className?: string
}

// Resets right away when the cart is empty, otherwise asks first
export default function CancelOrderButton({ variant = 'ghost', className }: Props) {
  const resetSession = useKioskStore((st) => st.resetSession)
  const cartEmpty = useKioskStore((st) => st.cart.length === 0)
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <>
      <Button variant={variant} className={className} onClick={() => (cartEmpty ? resetSession() : setConfirmOpen(true))}>
        Cancel order
      </Button>
      <ConfirmDialog
        open={confirmOpen}
        title="Cancel your order?"
        message="Everything in your order will be removed."
        confirmLabel="Cancel order"
        cancelLabel="Keep ordering"
        onConfirm={resetSession}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}
