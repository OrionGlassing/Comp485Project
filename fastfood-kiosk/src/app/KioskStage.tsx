import { useEffect, useState, type ReactNode } from 'react'
import s from './KioskStage.module.css'

const W = 1440
const H = 900
const getScale = () => Math.min(window.innerWidth / W, window.innerHeight / H)

export default function KioskStage({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(getScale)

  useEffect(() => {
    const onResize = () => setScale(getScale())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div className={s.letterbox}>
      <div id="stage" className={s.stage} style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
