import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import './Navbar.css'

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const { lang, t, toggleLanguage } = useLanguage()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (pathname === '/gallery') {
      setScrolled(true)
      return
    }
    const threshold = pathname === '/' ? window.innerHeight * 0.85 : window.innerHeight * 0.38
    setScrolled(window.scrollY > threshold)
    const handleScroll = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  const handleLinkClick = () => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }

  const navLinks = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.accommodation, to: '/accommodation' },
    { label: t.nav.gallery, to: '/gallery' },
    { label: t.nav.contact, to: null },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'navbar--solid' : ''}`}>
      <div className="navbar-inner">
        <div className="navbar-left">
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div className="navbar-links">
          {navLinks.map(link =>
            link.to ? (
              <Link
                key={link.to}
                to={link.to}
                className="nav-link"
                onClick={() => handleLinkClick()}
              >
                {link.label}
              </Link>
            ) : (
              <button key={link.label} className="nav-link nav-link-btn" onClick={scrollToContact}>
                {link.label}
              </button>
            )
          )}
        </div>

        <div className="navbar-right">
          <button className="lang-btn" onClick={toggleLanguage}>
            <img
              src={lang === 'en' ? '/flags/sk.svg' : '/flags/en.svg'}
              alt={lang === 'en' ? 'Slovak' : 'English'}
              className="lang-flag"
            />
            <span>{lang === 'en' ? 'SK' : 'EN'}</span>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        {navLinks.map(link =>
          link.to ? (
            <Link
              key={link.to}
              to={link.to}
              className="mobile-nav-link"
              onClick={() => handleLinkClick()}
            >
              {link.label}
            </Link>
          ) : (
            <button
              key={link.label}
              className="mobile-nav-link mobile-nav-btn"
              onClick={() => { scrollToContact(); setMenuOpen(false) }}
            >
              {link.label}
            </button>
          )
        )}
      </div>
    </nav>
  )
}
