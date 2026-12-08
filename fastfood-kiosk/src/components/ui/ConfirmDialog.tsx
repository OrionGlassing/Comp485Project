import Button from './Button'
import Modal from './Modal'
import s from './ui.module.css'

type Props = {
  open: boolean
  title: string
  message: string
  confirmLabel: string
  cancelLabel?: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({ open, title, message, confirmLabel, cancelLabel = 'Go back', onConfirm, onCancel }: Props) {
  return (
    <Modal open={open} onClose={onCancel} className={s.dialog}>
      <h2 className={s.dialogTitle}>{title}</h2>
      <p className={s.dialogMessage}>{message}</p>
      <div className={s.dialogActions}>
        <Button variant="secondary" onClick={onCancel}>{cancelLabel}</Button>
        <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  )
}
