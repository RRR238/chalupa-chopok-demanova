import { useEffect } from 'react'
import './Lightbox.css'

type LightboxProps = {
  images: string[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function Lightbox({ images, index, onClose, onPrev, onNext }: LightboxProps) {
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

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close">✕</button>

      <button
        className="lightbox-arrow lightbox-arrow--left"
        onClick={e => { e.stopPropagation(); onPrev() }}
        aria-label="Previous"
      >
        ‹
      </button>

      <div className="lightbox-img-wrap" onClick={e => e.stopPropagation()}>
        <img src={images[index]} alt={`Gallery ${index + 1}`} className="lightbox-img" />
      </div>

      <button
        className="lightbox-arrow lightbox-arrow--right"
        onClick={e => { e.stopPropagation(); onNext() }}
        aria-label="Next"
      >
        ›
      </button>

      <div className="lightbox-counter">{index + 1} / {images.length}</div>
    </div>
  )
}
