import { useState, useRef, useEffect } from 'react'
import Lightbox from '../components/Lightbox'
import './GalleryPage.css'

const images = Array.from({ length: 19 }, (_, i) => `/gallery/${i + 1}.jpg`)

const COLS = 3
const totalRows = Math.ceil(images.length / COLS)
const ROW_DELAY = 500 // ms minimum between row unlocks

const getRowSize = (row: number) =>
  row === totalRows - 1 ? images.length - row * COLS : COLS

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [ready, setReady] = useState(false)
  const [unlockedRows, setUnlockedRows] = useState(1)
  const rowProgress = useRef<number[]>(Array(totalRows).fill(0))
  const rowTimers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    return () => {
      rowTimers.current.forEach(clearTimeout)
    }
  }, [])

  const handlePrev = () =>
    setLightboxIndex(i => (i! + images.length - 1) % images.length)

  const handleNext = () =>
    setLightboxIndex(i => (i! + 1) % images.length)

  const unlockNext = (rowIndex: number) => {
    const t = setTimeout(() => {
      if (rowIndex === 0) setReady(true)
      setUnlockedRows(prev => Math.min(prev + 1, totalRows))
    }, ROW_DELAY)
    rowTimers.current.push(t)
  }

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>, rowIndex: number) => {
    const item = e.currentTarget.closest('.gallery-item')
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        item?.classList.add('gallery-item--visible')
      })
    })

    rowProgress.current[rowIndex]++
    if (rowProgress.current[rowIndex] >= getRowSize(rowIndex)) {
      unlockNext(rowIndex)
    }
  }

  return (
    <div className="gallery-page">
      {!ready && <div className="gallery-loader" />}

      <div className={`gallery-content ${ready ? 'gallery-content--ready' : ''}`}>
        <div className="gallery-grid">
          {images.map((src, i) => {
            const row = Math.floor(i / COLS)
            const isUnlocked = row < unlockedRows

            return (
              <div
                key={src}
                className="gallery-item"
                onClick={() => setLightboxIndex(i)}
              >
                {isUnlocked && (
                  <img
                    src={src}
                    alt={`Gallery ${i + 1}`}
                    onLoad={e => handleLoad(e, row)}
                    onError={() => {
                      rowProgress.current[row]++
                      if (rowProgress.current[row] >= getRowSize(row)) unlockNext(row)
                    }}
                  />
                )}
                <div className="gallery-item-overlay">
                  <span className="gallery-zoom-icon">⊕</span>
                </div>
              </div>
            )
          })}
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
