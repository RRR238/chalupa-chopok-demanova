import { useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import './Contact.css'

export default function Contact() {
  const { t } = useLanguage()
  const { pathname } = useLocation()

  return (
    <section id="contact" className="contact">
      <div className="contact-info">
        <h2 className="contact-heading">{t.contact.heading}</h2>
        <div className="contact-divider" />

        <ul className="contact-list">
          <li className="contact-item">
            <span className="contact-icon">📞</span>
            <div>
              <span className="contact-label">{t.contact.phone}</span>
              <a className="contact-value contact-value--link" href="tel:+421948050720">+421 948 050 720</a>
            </div>
          </li>
          <li className="contact-item">
            <span className="contact-icon">✉️</span>
            <div>
              <span className="contact-label">{t.contact.email}</span>
              <a className="contact-value contact-value--link" href="mailto:info@travelfun.sk">info@travelfun.sk</a>
            </div>
          </li>
          <li className="contact-item">
            <span className="contact-icon">📍</span>
            <div>
              <span className="contact-label">{t.contact.address}</span>
              <span className="contact-value">Mládeže 117 Demänová<br />031 01 Liptovský Mikuláš<br />{t.contact.country}</span>
            </div>
          </li>
        </ul>
      </div>

      <div className="contact-map">
        <iframe
          key={pathname}
          title="Location map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=19.569%2C49.052%2C19.599%2C49.072&layer=mapnik&marker=49.06230528809496%2C19.58422742279974"
          loading="lazy"
        />
      </div>
    </section>
  )
}
