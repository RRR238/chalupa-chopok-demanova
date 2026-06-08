import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Contact from './components/Contact'
import ContactModal from './components/ContactModal'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AccommodationPage from './pages/AccommodationPage'
import GalleryPage from './pages/GalleryPage'
import './App.css'

function AppContent() {
  const [contactOpen, setContactOpen] = useState(false)

  useEffect(() => {
    const handler = () => setContactOpen(true)
    window.addEventListener('open-contact', handler)
    return () => window.removeEventListener('open-contact', handler)
  }, [])

  return (
    <>
      <ScrollToTop />
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/accommodation" element={<AccommodationPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
        <Contact />
      </div>
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
