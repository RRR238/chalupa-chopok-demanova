import { useState, useEffect, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import './ContactModal.css'

type Props = {
  onClose: () => void
}

export default function ContactModal({ onClose }: Props) {
  const { t } = useLanguage()
  const f = t.contactForm
  const overlayRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    message: '',
  })

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const scrollFieldIntoView = (el: HTMLElement) => {
    const card = cardRef.current
    if (!card) return
    const elRect = el.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const overshoot = elRect.bottom - cardRect.bottom + 24
    if (overshoot > 0) {
      card.scrollBy({ top: overshoot, behavior: 'smooth' })
    }
  }

  // Reposition modal above keyboard when it appears (iOS + Android)
  useEffect(() => {
    const vv = window.visualViewport
    if (!vv) return

    const adjust = () => {
      const overlay = overlayRef.current
      const card = cardRef.current
      if (!overlay || !card) return

      overlay.style.top = `${vv.offsetTop}px`
      overlay.style.height = `${vv.height}px`
      overlay.style.bottom = 'auto'
      card.style.maxHeight = `${vv.height * 0.95}px`

      setTimeout(() => {
        const active = document.activeElement
        if (active instanceof HTMLElement) scrollFieldIntoView(active)
      }, 200)
    }

    const reset = () => {
      const overlay = overlayRef.current
      const card = cardRef.current
      if (overlay) { overlay.style.top = ''; overlay.style.height = ''; overlay.style.bottom = '' }
      if (card) card.style.maxHeight = ''
    }

    vv.addEventListener('resize', adjust)
    return () => {
      vv.removeEventListener('resize', adjust)
      reset()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    if (name === 'guests') {
      if (value === '') {
        setForm(prev => ({ ...prev, guests: '' }))
      } else {
        const n = parseInt(value, 10)
        if (!isNaN(n)) setForm(prev => ({ ...prev, guests: String(Math.min(7, Math.max(1, n))) }))
      }
      return
    }
    if (name === 'fullName' || name === 'email') {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
    setForm(prev => {
      const updated = { ...prev, [name]: value }
      if (name === 'checkIn' && prev.checkOut && value >= prev.checkOut) {
        updated.checkOut = ''
      }
      return updated
    })
  }

  const handleGuestsBlur = () => {
    setForm(prev => ({
      ...prev,
      guests: String(Math.min(7, Math.max(1, Number(prev.guests) || 1))),
    }))
  }

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({})

  useEffect(() => {
    if (status === 'success') {
      cardRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [status])

  const handleTextareaFocus = () => {
    setTimeout(() => {
      if (textareaRef.current) scrollFieldIntoView(textareaRef.current)
    }, 350)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: { fullName?: string; email?: string } = {}
    if (!form.fullName.trim()) newErrors.fullName = f.errorRequired
    if (!form.email.trim()) newErrors.email = f.errorRequired
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = f.errorEmail
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }
    setStatus('sending')
    try {
      const body = new URLSearchParams()
      Object.entries(form).forEach(([k, v]) => body.append(k, String(v)))
      const res = await fetch('/send-mail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      const data = await res.json()
      setStatus(data.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className={`cmodal-overlay${status === 'success' ? ' cmodal-overlay--success' : ''}`} ref={overlayRef} onClick={onClose}>
      <div className="cmodal-card" ref={cardRef} onClick={e => e.stopPropagation()}>
        <button className="cmodal-close" onClick={onClose} aria-label="Close">✕</button>

        {status !== 'success' && <h2 className="cmodal-heading">{f.heading}</h2>}
        {status !== 'success' && <div className="cmodal-divider" />}

        {status === 'success' ? (
          <div className="cmodal-success">
            <div className="cmodal-success-icon">✓</div>
            <h3>{f.successTitle}</h3>
            <p>{f.successText}</p>
          </div>
        ) : (
          <form className="cmodal-form" onSubmit={handleSubmit} noValidate>

            <div className="form-row">
              <div className="form-field">
                <label>{f.fullName} <span className="form-required">*</span></label>
                <input type="text" name="fullName" value={form.fullName} onChange={handleChange} className={errors.fullName ? 'input--error' : ''} />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>
            </div>

            <div className="form-row form-row--2">
              <div className="form-field">
                <label>{f.phone}</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label>{f.email} <span className="form-required">*</span></label>
                <input type="email" name="email" value={form.email} onChange={handleChange} className={errors.email ? 'input--error' : ''} />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-row form-row--3">
              <div className="form-field">
                <label>{f.checkIn}</label>
                <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label>{f.checkOut}</label>
                <input type="date" name="checkOut" value={form.checkOut} min={form.checkIn || ''} onChange={handleChange} />
              </div>
              <div className="form-field">
                <label>{f.guests}</label>
                <input type="number" name="guests" min="1" max="7" value={form.guests} onChange={handleChange} onBlur={handleGuestsBlur} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label>{f.message}</label>
                <textarea ref={textareaRef} name="message" rows={4} value={form.message} onChange={handleChange} onFocus={handleTextareaFocus} />
              </div>
            </div>

            {status === 'error' && (
              <p className="cmodal-error">{f.errorText}</p>
            )}

            <button type="submit" className="cmodal-submit" disabled={status === 'sending'}>
              {status === 'sending' ? f.sending : f.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
