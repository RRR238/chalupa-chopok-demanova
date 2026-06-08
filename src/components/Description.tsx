import { useEffect, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import './Description.css'

export default function Description() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = Array.from(sectionRef.current?.querySelectorAll('.desc-animate') ?? [])
    if (!items.length) return

    items.forEach(item => item.classList.remove('desc-animate--visible'))

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('desc-animate--visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    items.forEach(item => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="description" className="description">
      <div className="description-inner" ref={sectionRef}>
        <h2 className="description-heading desc-animate">{t.description.heading}</h2>
        <div className="description-divider desc-animate" style={{ transitionDelay: '0.1s' }} />
        {t.description.paragraphs.map((para, i) => (
          <p
            key={i}
            className="description-body desc-animate"
            style={{ transitionDelay: `${0.15 + i * 0.12}s` }}
          >
            {para}
          </p>
        ))}

        <div className="price-banner desc-animate" style={{ transitionDelay: `${0.15 + t.description.paragraphs.length * 0.12}s` }}>
          <div className="price-banner-overlay" />
          <div className="price-banner-content">
            <div className="price-banner-text">
              <span className="price-banner-label">{t.description.priceBannerLabel}</span>
              <span className="price-banner-price">{t.description.priceBannerPrice}</span>
              <span className="price-banner-night">{t.description.priceBannerNight}</span>
            </div>
            <button className="price-banner-btn" onClick={() => window.dispatchEvent(new CustomEvent('open-contact'))}>
              {t.description.priceBannerCta} →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
