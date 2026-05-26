import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Contact from './components/Contact'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AccommodationPage from './pages/AccommodationPage'
import GalleryPage from './pages/GalleryPage'
import './App.css'

function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/accommodation" element={<AccommodationPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
        <Contact />
      </div>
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
