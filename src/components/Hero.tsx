import { useState, useEffect, useRef } from 'react'
import './Hero.css'

const IMAGES = [
  '/hero/hero1.jpg',
  '/hero/hero2.jpg',
  '/hero/hero3.jpg',
  '/hero/hero4.jpg',
]
const N = IMAGES.length

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [ready, setReady] = useState(false)
  const [swipePhase, setSwipePhase] = useState<'idle' | 'dragging' | 'snapping'>('idle')
  const [dragOffset, setDragOffset] = useState(0)
  const [suppressFade, setSuppressFade] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const swipePhaseRef = useRef(swipePhase)
  swipePhaseRef.current = swipePhase

  // Re-enable fade transitions one frame after switching back from swipe mode
  useEffect(() => {
    if (!suppressFade) return
    const id = requestAnimationFrame(() => setSuppressFade(false))
    return () => cancelAnimationFrame(id)
  }, [suppressFade])

  const scheduleNext = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      if (swipePhaseRef.current !== 'idle') return
      setCurrent(c => (c + 1) % N)
    }, 4500)
  }

  useEffect(() => {
    const img = new window.Image()
    img.onload = () => setReady(true)
    img.src = IMAGES[0]
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!ready) return
    scheduleNext()
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [ready, current])

  const prev = () => setCurrent(c => (c + N - 1) % N)
  const next = () => setCurrent(c => (c + 1) % N)

  const handleTouchStart = (e: React.TouchEvent) => {
    if (swipePhase !== 'idle') return
    touchStartX.current = e.touches[0].clientX
    setSwipePhase('dragging')
    if (timerRef.current) clearTimeout(timerRef.current)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (swipePhase !== 'dragging' || touchStartX.current === null) return
    setDragOffset((e.touches[0].clientX - touchStartX.current) / window.innerWidth * 100)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (swipePhase !== 'dragging' || touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    setSwipePhase('snapping')

    if (Math.abs(dx) > 50) {
      const goNext = dx < 0
      setDragOffset(goNext ? -100 : 100)
      setTimeout(() => {
        setSuppressFade(true)
        setCurrent(c => goNext ? (c + 1) % N : (c + N - 1) % N)
        setDragOffset(0)
        setSwipePhase('idle')
      }, 380)
    } else {
      setDragOffset(0)
      setTimeout(() => {
        setSuppressFade(true)
        setSwipePhase('idle')
        scheduleNext()
      }, 380)
    }
  }

  const isSwipeActive = swipePhase !== 'idle'
  const prevIdx = (current + N - 1) % N
  const nextIdx = (current + 1) % N

  return (
    <>
      {!ready && <div className="hero-loader" />}

      <section
        id="home"
        className={`hero ${ready ? 'hero--ready' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="hero-slides">
          {IMAGES.map((src, i) => {
            if (isSwipeActive) {
              let basePct: number
              if (i === prevIdx) basePct = -100
              else if (i === current) basePct = 0
              else if (i === nextIdx) basePct = 100
              else return null

              return (
                <div
                  key={src}
                  className="hero-slide"
                  style={{
                    backgroundImage: `url(${src})`,
                    transform: `translateX(${basePct + dragOffset}%)`,
                    transition: swipePhase === 'snapping' ? 'transform 0.38s ease-out' : 'none',
                    opacity: 1,
                  }}
                />
              )
            }

            return (
              <div
                key={src}
                className={`hero-slide${i === current ? ' hero-slide--active' : ''}`}
                style={{
                  backgroundImage: `url(${src})`,
                  ...(suppressFade ? { transition: 'none' } : {}),
                }}
              />
            )
          })}
        </div>

        <div className="hero-overlay" />

        <div className="hero-title">
          <p className="hero-title-small">Chalupa</p>
          <h1 className="hero-title-main">Chopok Demänová</h1>
        </div>

        <button className="hero-arrow hero-arrow--left" onClick={prev} aria-label="Previous"><span>&#8249;</span></button>
        <button className="hero-arrow hero-arrow--right" onClick={next} aria-label="Next"><span>&#8250;</span></button>
      </section>
    </>
  )
}
