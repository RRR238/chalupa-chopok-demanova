import { useEffect, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import './Description.css'

export default function Description() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = Array.from(sectionRef.current?.querySelectorAll('.desc-animate') ?? [])
    if (!items.length) return

    // reset first so re-navigation always restarts animation
    items.forEach(item => item.classList.remove('desc-animate--visible'))

    // delay gives useLayoutEffect ScrollToTop time to settle before we check viewport
    const setup = setTimeout(() => {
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
    }, 150)

    return () => {
      clearTimeout(setup)
    }
  }, [t])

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
      </div>
    </section>
  )
}
