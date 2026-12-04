import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations, type Language, type PortfolioCopy } from './translations'

interface LanguageContextValue {
  language: Language
  copy: PortfolioCopy
  setLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLanguage(): Language {
  const storedLanguage = window.localStorage.getItem('portfolio-language')
  if (storedLanguage === 'es' || storedLanguage === 'en') return storedLanguage
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const copy = translations[language]

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang
    document.title = copy.metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.metaDescription)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy.metaDescription)
    window.localStorage.setItem('portfolio-language', language)
  }, [copy, language])

  const value = useMemo(() => ({ language, copy, setLanguage }), [language, copy])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
