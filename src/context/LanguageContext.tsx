import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { translations } from '../i18n'
import type { Lang, Translations } from '../i18n/types'

interface LanguageContextValue {
  lang: Lang
  t: Translations
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

interface LanguageProviderProps {
  children: ReactNode
  translationsMap?: Record<Lang, Translations>
}

export function LanguageProvider({ children, translationsMap = translations }: LanguageProviderProps) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem('lang')
      if (stored === 'es' || stored === 'en') return stored
    } catch {}
    return 'es'
  })

  useEffect(() => {
    try { localStorage.setItem('lang', lang) } catch {}
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  const toggleLang = () => setLang((l) => (l === 'es' ? 'en' : 'es'))

  return (
    <LanguageContext.Provider value={{ lang, t: translationsMap[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
