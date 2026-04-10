import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '../lib/translations'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('cafe-lang') || 'ar'
  })

  const t = translations[lang]

  useEffect(() => {
    localStorage.setItem('cafe-lang', lang)
    document.documentElement.lang = t.lang
    document.documentElement.dir = t.dir
    document.body.style.fontFamily = t.fontFamily
  }, [lang, t])

  const toggleLang = () => {
    setLang(prev => (prev === 'ar' ? 'en' : 'ar'))
  }

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
