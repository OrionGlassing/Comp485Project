import { useState } from 'react'
import { asset } from '../../lib/assets'
import s from './ui.module.css'

// Shows public/images/brand/logo.svg, or a text wordmark until it exists
export default function Logo({ height = 56 }: { height?: number }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className={s.wordmark}>Sandwich Co.</span>
  return <img src={asset('images/brand/logo.svg')} alt="Sandwich Co." style={{ height }} onError={() => setFailed(true)} />
}
