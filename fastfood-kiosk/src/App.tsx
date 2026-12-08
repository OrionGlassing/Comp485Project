import { MotionConfig } from 'motion/react'
import KioskStage from './app/KioskStage'
import ScreenSwitcher from './app/ScreenSwitcher'

export default function App() {
  return (
    <MotionConfig reducedMotion="never">
      <KioskStage>
        <ScreenSwitcher />
      </KioskStage>
    </MotionConfig>
  )
}
