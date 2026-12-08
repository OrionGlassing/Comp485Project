import { AnimatePresence, motion } from 'motion/react'
import { useKioskStore } from '../store/kioskStore'
import WelcomeScreen from '../screens/WelcomeScreen/WelcomeScreen'
import MenuScreen from '../screens/MenuScreen/MenuScreen'
import CheckoutScreen from '../screens/CheckoutScreen/CheckoutScreen'
import ConfirmationScreen from '../screens/ConfirmationScreen/ConfirmationScreen'
import IdleTimeout from './IdleTimeout'

const screens = {
  welcome: WelcomeScreen,
  menu: MenuScreen,
  checkout: CheckoutScreen,
  confirmation: ConfirmationScreen,
}

export default function ScreenSwitcher() {
  const screen = useKioskStore((s) => s.screen)
  const Screen = screens[screen]

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          style={{ position: 'absolute', inset: 0 }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.26, ease: 'easeOut' } }}
          exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
        >
          <Screen />
        </motion.div>
      </AnimatePresence>
      {(screen === 'menu' || screen === 'checkout') && <IdleTimeout />}
    </>
  )
}
