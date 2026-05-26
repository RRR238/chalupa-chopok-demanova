import { useState, useEffect, useRef } from 'react'
import './Lightbox.css'

type Props = {
  images: string[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function Lightbox({ images, index, onClose, onPrev, onNext }: Props) {
  const [offset, setOffset] = useState(0)
  const [phase, setPhase] = useState<'idle' | 'dragging' | 'transitioning'>('idle')
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onPrev, onNext])

  const handleTouchStart = (e: React.TouchEvent) => {
    if (phase !== 'idle') return
    touchStartX.current = e.touches[0].clientX
    setPhase('dragging')
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (phase !== 'dragging' || touchStartX.current === null) return
    setOffset((e.touches[0].clientX - touchStartX.current) / window.innerWidth * 100)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (phase !== 'dragging' || touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    setPhase('transitioning')

    if (Math.abs(dx) > 50) {
      const goNext = dx < 0
      setOffset(goNext ? -100 : 100)
      setTimeout(() => {
        goNext ? onNext() : onPrev()
        setOffset(0)
        setPhase('idle')
      }, 350)
    } else {
      setOffset(0)
      setTimeout(() => setPhase('idle'), 350)
    }
  }

  const prevIdx = (index - 1 + images.length) % images.length
  const nextIdx = (index + 1) % images.length

  const slots = [
    { src: images[prevIdx], basePct: -100 },
    { src: images[index], basePct: 0 },
    { src: images[nextIdx], basePct: 100 },
  ]

  return (
    <div className="lightbox">
      <button className="lightbox-close" onClick={onClose} aria-label="Close">✕</button>

      <div
        className="lightbox-track"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {slots.map(({ src, basePct }) => (
          <div
            key={src}
            className="lightbox-slide"
            style={{
              transform: `translateX(${basePct + offset}%)`,
              transition: phase === 'transitioning' ? 'transform 0.35s ease-out' : 'none',
            }}
            onClick={onClose}
          >
            <img
              src={src}
              alt=""
              className="lightbox-img"
              onClick={e => e.stopPropagation()}
            />
          </div>
        ))}
      </div>

      <button
        className="lightbox-arrow lightbox-arrow--left"
        onClick={e => { e.stopPropagation(); onPrev() }}
        aria-label="Previous"
      >‹</button>
      <button
        className="lightbox-arrow lightbox-arrow--right"
        onClick={e => { e.stopPropagation(); onNext() }}
        aria-label="Next"
      >›</button>

      <div className="lightbox-counter">{index + 1} / {images.length}</div>
    </div>
  )
}
