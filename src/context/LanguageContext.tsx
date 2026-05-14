import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { translations, type Language } from '../translations'

type LanguageContextType = {
  lang: Language
  t: typeof translations['en']
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en')

  const toggleLanguage = () => setLang(prev => (prev === 'en' ? 'sk' : 'en'))

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
