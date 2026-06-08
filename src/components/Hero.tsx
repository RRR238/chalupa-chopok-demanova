import { useState, useEffect, useRef } from 'react'
import './Hero.css'

const IMAGES_DESKTOP = [
  '/hero/hero1.jpg',
  '/hero/hero2.jpg',
  '/hero/hero3.jpg',
  '/hero/hero4.jpg',
]
const IMAGES_MOBILE = [
  '/hero/hero1-mobile.jpg',
  '/hero/hero2-mobile.jpg',
  '/hero/hero3-mobile.jpg',
  '/hero/hero4-mobile.jpg',
]
const N = IMAGES_DESKTOP.length

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [ready, setReady] = useState(false)
  const [images, setImages] = useState<string[]>(() =>
    window.matchMedia('(max-width: 768px)').matches ? IMAGES_MOBILE : IMAGES_DESKTOP
  )
  const imagesRef = useRef(images)
  const [swipePhase, setSwipePhase] = useState<'idle' | 'dragging' | 'snapping'>('idle')
  const [suppressFade, setSuppressFade] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)
  const verticalLocked = useRef(false)
  const dragActivated = useRef(false)
  const dragOffsetRef = useRef(0)
  const slideRefs = useRef(new Map<string, HTMLDivElement>())
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const swipePhaseRef = useRef(swipePhase)
  const prevIdxRef = useRef(0)
  const currentRef = useRef(0)
  const nextIdxRef = useRef(1)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const handler = (e: MediaQueryListEvent) => {
      const next = e.matches ? IMAGES_MOBILE : IMAGES_DESKTOP
      imagesRef.current = next
      setImages(next)
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const updateSwipePhase = (p: 'idle' | 'dragging' | 'snapping') => {
    swipePhaseRef.current = p
    setSwipePhase(p)
  }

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
    img.src = imagesRef.current[0]
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!ready) return
    scheduleNext()
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [ready, current])

  const prevIdx = (current + N - 1) % N
  const nextIdx = (current + 1) % N
  prevIdxRef.current = prevIdx
  currentRef.current = current
  nextIdxRef.current = nextIdx

  const setSlideTransforms = (pct: number, withTransition: boolean) => {
    const tr = withTransition ? 'transform 0.38s ease-out' : 'none'
    const apply = (src: string, base: number) => {
      const el = slideRefs.current.get(src)
      if (!el) return
      el.style.transform = `translate3d(${base + pct}%, 0, 0)`
      el.style.transition = tr
    }
    apply(imagesRef.current[prevIdxRef.current], -100)
    apply(imagesRef.current[currentRef.current], 0)
    apply(imagesRef.current[nextIdxRef.current], 100)
  }

  const prev = () => setCurrent(c => (c + N - 1) % N)
  const next = () => setCurrent(c => (c + 1) % N)

  const handleTouchStart = (e: React.TouchEvent) => {
    if (swipePhaseRef.current !== 'idle') return
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
    dragActivated.current = false
    verticalLocked.current = false
    if (timerRef.current) clearTimeout(timerRef.current)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || verticalLocked.current) return
    const dx = e.touches[0].clientX - touchStartX.current
    const dy = e.touches[0].clientY - (touchStartY.current ?? 0)
    if (!dragActivated.current) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      if (Math.abs(dy) > Math.abs(dx)) {
        verticalLocked.current = true
        touchStartX.current = null
        scheduleNext()
        return
      }
      if (Math.abs(dx) < 18) return
      dragActivated.current = true
      dragOffsetRef.current = 0
      updateSwipePhase('dragging')
      return
    }
    const pct = Math.max(-100, Math.min(100, dx / window.innerWidth * 100))
    dragOffsetRef.current = pct
    setSlideTransforms(pct, false)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    if (!dragActivated.current) {
      touchStartX.current = null
      scheduleNext()
      return
    }
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null

    if (Math.abs(dx) > 50) {
      const goNext = dx < 0
      const snapTarget = goNext ? -100 : 100
      dragOffsetRef.current = snapTarget
      updateSwipePhase('snapping')
      setTimeout(() => {
        setSuppressFade(true)
        dragOffsetRef.current = 0
        setCurrent(c => goNext ? (c + 1) % N : (c + N - 1) % N)
        updateSwipePhase('idle')
      }, 380)
    } else {
      const currentPct = dragOffsetRef.current
      dragOffsetRef.current = 0
      setSlideTransforms(currentPct, false)
      slideRefs.current.get(imagesRef.current[currentRef.current])?.getBoundingClientRect()
      setSlideTransforms(0, true)
      setTimeout(() => {
        setSuppressFade(true)
        updateSwipePhase('idle')
        scheduleNext()
      }, 380)
    }
  }

  const handleTouchCancel = () => {
    touchStartX.current = null
    dragActivated.current = false
    verticalLocked.current = false
    dragOffsetRef.current = 0
    setSuppressFade(true)
    updateSwipePhase('idle')
    scheduleNext()
  }

  const isSwipeActive = swipePhase !== 'idle'

  return (
    <>
      {!ready && <div className="hero-loader" />}

      <section
        id="home"
        className={`hero ${ready ? 'hero--ready' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        <div className="hero-slides">
          {images.map((src, i) => {
            if (isSwipeActive) {
              let basePct: number
              if (i === prevIdx) basePct = -100
              else if (i === current) basePct = 0
              else if (i === nextIdx) basePct = 100
              else return null

              return (
                <div
                  key={src}
                  ref={el => { if (el) slideRefs.current.set(src, el); else slideRefs.current.delete(src) }}
                  className="hero-slide"
                  style={{
                    backgroundImage: `url(${src})`,
                    transform: `translate3d(${basePct + dragOffsetRef.current}%, 0, 0)`,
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
