import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Logo from '../../components/ui/Logo'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { asset } from '../../lib/assets'
import { useKioskStore } from '../../store/kioskStore'
import s from './WelcomeScreen.module.css'

// Slideshow images in public/images/brand/
const HEROES = ['hero1.webp', 'hero2.webp'].map((f) => asset(`images/brand/${f}`))
const SLIDE_SECONDS = 4

export default function WelcomeScreen() {
  const startOrder = useKioskStore((st) => st.startOrder)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    HEROES.forEach((src) => (new Image().src = src))
    const timer = setInterval(() => setSlide((i) => (i + 1) % HEROES.length), SLIDE_SECONDS * 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        startOrder()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [startOrder])

  return (
    <button className={s.screen} onClick={startOrder}>
      <span className={s.logo}><Logo height={72} /></span>

      <span className={s.text}>
        <span className={s.headline}>Hungry?<br />We've got you.</span>
        <span className={s.sub}>Fresh sandwiches, made just how you like.</span>
      </span>

      <motion.span
        className={s.hero}
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.span
          key={`circle-${slide}`}
          className={s.heroCircle}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
        />
        <AnimatePresence mode="wait">
          <motion.span
            key={slide}
            className={s.heroSlide}
            initial={{ scale: 0.3, rotate: -30, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1, transition: { type: 'spring', duration: 0.6, bounce: 0.45 } }}
            exit={{ scale: 0.3, rotate: 30, opacity: 0, transition: { duration: 0.22, ease: 'easeIn' } }}
          >
            <ImageWithFallback src={HEROES[slide]} alt="" className={s.heroImage} />
          </motion.span>
        </AnimatePresence>
      </motion.span>

      <motion.span
        className={s.pill}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        Tap anywhere to start
      </motion.span>
    </button>
  )
}
