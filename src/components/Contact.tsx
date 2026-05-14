import { useLanguage } from '../context/LanguageContext'
import './Contact.css'

export default function Contact() {
  const { t } = useLanguage()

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
              <span className="contact-value">+421 900 000 000</span>
            </div>
          </li>
          <li className="contact-item">
            <span className="contact-icon">✉️</span>
            <div>
              <span className="contact-label">{t.contact.email}</span>
              <span className="contact-value">info@chalupachopok.sk</span>
            </div>
          </li>
          <li className="contact-item">
            <span className="contact-icon">📍</span>
            <div>
              <span className="contact-label">{t.contact.address}</span>
              <span className="contact-value">Demänovská dolina 123<br />031 01 Liptovský Mikuláš<br />Slovakia</span>
            </div>
          </li>
        </ul>
      </div>

      <div className="contact-map">
        <iframe
          title="Location map"
          src="https://maps.google.com/maps?q=48.9315,19.5789&z=14&output=embed"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}
