import { useState, useEffect, useRef } from 'react'
import Lightbox from '../components/Lightbox'
import './GalleryPage.css'

const images = Array.from({ length: 19 }, (_, i) => `/gallery/${i + 1}.png`)

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = gridRef.current?.querySelectorAll('.gallery-item')
    if (!items) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('gallery-item--visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    items.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const handlePrev = () =>
    setLightboxIndex(i => (i! + images.length - 1) % images.length)

  const handleNext = () =>
    setLightboxIndex(i => (i! + 1) % images.length)

  return (
    <div className="gallery-page">
      <div className="gallery-content">
        <div className="gallery-grid" ref={gridRef}>
          {images.map((src, i) => (
            <div
              key={src}
              className="gallery-item"
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
              onClick={() => setLightboxIndex(i)}
            >
              <img src={src} alt={`Gallery ${i + 1}`} loading="lazy" />
              <div className="gallery-item-overlay">
                <span className="gallery-zoom-icon">⊕</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </div>
  )
}
