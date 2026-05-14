import { useLanguage } from '../context/LanguageContext'
import './Accommodation.css'

export default function Accommodation() {
  const { t } = useLanguage()
  const a = t.accommodation

  return (
    <section id="accommodation" className="accom">
      <div className="accom-banner">
        <div className="accom-banner-overlay" />
        <h2 className="accom-banner-title">{a.banner}</h2>
      </div>

      <div className="accom-content">
        <p className="accom-intro">{a.intro}</p>

        <div className="accom-grid">
          <div className="accom-block">
            <h3 className="accom-block-heading">{a.rooms}</h3>
            <ul className="accom-room-list">
              {a.roomList.map(room => (
                <li key={room.name} className="accom-room-item">
                  <span className="accom-room-name">{room.name}</span>
                  <span className="accom-room-desc">{room.desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="accom-block">
            <h3 className="accom-block-heading">{a.amenities}</h3>
            <ul className="accom-amenity-list">
              {a.amenityList.map(item => (
                <li key={item} className="accom-amenity-item">
                  <span className="accom-check">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="accom-capacity">
              <span className="accom-capacity-label">{a.capacity}:</span>
              <span className="accom-capacity-value">{a.capacityValue}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
