import { useEffect, useState } from 'react'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { useCountdown } from '../hooks/useCountdown'
import { useKioskStore } from '../store/kioskStore'
import ui from '../components/ui/ui.module.css'

const IDLE_SECONDS = 60
const WARNING_SECONDS = 15

// After 60 s without a touch, asks "Are you still there?" and resets 15s later
export default function IdleTimeout() {
  const [warning, setWarning] = useState(false)

  useEffect(() => {
    if (warning) return
    let timer = setTimeout(() => setWarning(true), IDLE_SECONDS * 1000)
    const restart = () => {
      clearTimeout(timer)
      timer = setTimeout(() => setWarning(true), IDLE_SECONDS * 1000)
    }
    // capture so scrolling inside any list also counts
    const events = ['pointerdown', 'keydown', 'wheel', 'scroll']
    events.forEach((e) => window.addEventListener(e, restart, { capture: true, passive: true }))
    return () => {
      clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, restart, { capture: true }))
    }
  }, [warning])

  return warning ? <IdleWarning onStay={() => setWarning(false)} /> : null
}

function IdleWarning({ onStay }: { onStay: () => void }) {
  const resetSession = useKioskStore((st) => st.resetSession)
  const secondsLeft = useCountdown(WARNING_SECONDS, resetSession)

  return (
    <Modal open onClose={onStay} className={ui.dialog}>
      <h2 className={ui.dialogTitle}>Are you still there?</h2>
      <p className={ui.dialogMessage}>Your order will be cleared in {secondsLeft} seconds.</p>
      <div className={ui.dialogActions}>
        <Button variant="secondary" onClick={resetSession}>Start over</Button>
        <Button onClick={onStay}>I'm still here</Button>
      </div>
    </Modal>
  )
}
