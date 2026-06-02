import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import './ContactPage.css'

export default function ContactPage() {
  const { t } = useLanguage()
  const f = t.contactForm
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    message: '',
  })

  useEffect(() => {
    const vv = window.visualViewport
    if (!vv) return
    let timer: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const active = document.activeElement
        if (active instanceof HTMLElement) {
          active.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
        }
      }, 100)
    }
    vv.addEventListener('resize', onResize)
    return () => {
      vv.removeEventListener('resize', onResize)
      clearTimeout(timer)
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'guests' ? Math.min(7, Math.max(1, Number(value))) : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <div className="contact-page">
      <div className="contact-form-wrap">
        <h2 className="contact-form-heading">{f.heading}</h2>
        <div className="contact-form-divider" />

        <form className="contact-form" onSubmit={handleSubmit} noValidate>

          <div className="form-row">
            <div className="form-field">
              <label>{f.fullName}</label>
              <input type="text" name="fullName" value={form.fullName} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row form-row--2">
            <div className="form-field">
              <label>{f.phone}</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label>{f.email}</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row form-row--3">
            <div className="form-field">
              <label>{f.checkIn}</label>
              <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label>{f.checkOut}</label>
              <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label>{f.guests}</label>
              <input type="number" name="guests" min="1" max="7" value={form.guests} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>{f.message}</label>
              <textarea name="message" rows={5} value={form.message} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="form-submit">{f.submit}</button>
        </form>
      </div>
    </div>
  )
}
