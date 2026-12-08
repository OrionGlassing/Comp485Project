import { useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'
import s from './ui.module.css'

type Props = { src: string; alt: string; className?: string }

export default function ImageWithFallback({ src, alt, className = '' }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  if (failedSrc === src) {
    return (
      <div className={`${s.imageFallback} ${className}`} role="img" aria-label={alt}>
        <UtensilsCrossed size="40%" />
      </div>
    )
  }
  return <img src={src} alt={alt} className={`${s.image} ${className}`} onError={() => setFailedSrc(src)} />
}
