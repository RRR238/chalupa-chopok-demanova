import { useState, useEffect } from 'react'
import './Hero.css'

const images = [
  '/hero/hero1.png',
  '/hero/hero2.png',
  '/hero/hero3.png',
  '/hero/hero4.png',
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="hero">
      {images.map((src, i) => (
        <div
          key={src}
          className={`hero-slide ${i === current ? 'hero-slide--active' : ''}`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}

      <div className="hero-overlay" />

      <div className="hero-title">
        <p className="hero-title-small">Chalupa</p>
        <h1 className="hero-title-main">Chopok Demänová</h1>
      </div>

      <div className="hero-dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'hero-dot--active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
