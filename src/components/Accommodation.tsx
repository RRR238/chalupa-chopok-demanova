import { useState, useEffect, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import './Accommodation.css'

export default function Accommodation() {
  const { t } = useLanguage()
  const a = t.accommodation
  const contentRef = useRef<HTMLDivElement>(null)
  const [bannerReady, setBannerReady] = useState(false)

  useEffect(() => {
    const img = new window.Image()
    img.onload = () => setBannerReady(true)
    img.src = '/accommodation/banner.jpg'
  }, [])

  useEffect(() => {
    const items = Array.from(contentRef.current?.querySelectorAll('.accom-animate') ?? [])
    if (!items.length) return

    items.forEach(item => item.classList.remove('accom-animate--visible'))

    const vh = window.innerHeight
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('accom-animate--visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    items.forEach(item => {
      const rect = (item as HTMLElement).getBoundingClientRect()
      if (rect.top < vh * 1.1) {
        item.classList.add('accom-animate--visible')
      } else {
        observer.observe(item)
      }
    })

    return () => observer.disconnect()
  }, [])

  return (
    <article className="accom" ref={contentRef}>
      <div className="accom-banner">
        <div className="accom-banner-overlay" />
        {!bannerReady && <div className="accom-loader" />}
      </div>

      <div className="accom-content">

        <h1 className="accom-title accom-animate">{a.banner}</h1>
        <div className="accom-divider accom-animate" style={{ transitionDelay: '0.08s' }} />
        <p className="accom-intro accom-animate" style={{ transitionDelay: '0.15s' }}>{a.intro}</p>

        <section className="accom-rooms accom-animate" style={{ transitionDelay: '0.1s' }}>
          <h2 className="accom-section-heading">{a.rooms}</h2>

          {a.roomList.map((room, i) => (
            <div key={i} className="accom-room accom-animate" style={{ transitionDelay: `${0.1 + i * 0.08}s` }}>
              <div className="accom-room-text">
                <h3 className="accom-room-name">{room.name}</h3>
                <p className="accom-room-desc">{room.desc}</p>
              </div>
              <div className="accom-room-photo" style={{ backgroundImage: `url(${room.img})` }} />
            </div>
          ))}
        </section>

        <section className="accom-amenities-section accom-animate">
          <h2 className="accom-section-heading">{a.amenities}</h2>
          <ul className="accom-amenity-list">
            {a.amenityList.map((item, i) => (
              <li key={i} className="accom-amenity-item">
                <span className="accom-check">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="accom-capacity">
            <span className="accom-capacity-label">{a.capacity}:</span>
            <span className="accom-capacity-value">{a.capacityValue}</span>
          </div>
        </section>

        <section className="accom-prices accom-animate">
          <h2 className="accom-section-heading">{a.priceList}</h2>
          <p className="accom-price-note">{a.priceNote}</p>
          <div className="accom-price-cards">
            {a.priceItems.map(item => (
              <div key={item.name} className="accom-price-card">
                <div className="accom-price-card-img" />
                <div className="accom-price-card-body">
                  <span className="accom-price-name">{item.name}</span>
                  <span className="accom-price-value">{item.price}</span>
                  <span className="accom-price-subnote">{item.note}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </article>
  )
}
