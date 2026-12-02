import { createContext, useContext, useState } from 'react'
import en from '../i18n/en'
import de from '../i18n/de'
import bg from '../i18n/bg'

// 02.12.2026 (BG-Umbau Stufe 1): Bulgarisch als dritte Sprache. Umschaltung nur im Browser,
// keine eigenen /bg/-Adressen. Unbekannte Sprachen fallen auf Englisch zurueck.
const translations = { en, de, bg }
export const LANGS = ['de', 'en', 'bg']

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('lang')
    if (LANGS.includes(saved)) return saved
    // Auto-detect browser language
    const browser = navigator.language?.slice(0, 2)
    return LANGS.includes(browser) ? browser : 'en'
  })

  const switchLang = (l) => {
    const next = LANGS.includes(l) ? l : 'en'
    setLang(next)
    localStorage.setItem('lang', next)
  }

  return (
    <LanguageContext.Provider value={{ lang, switchLang, t: translations[lang] || translations.en }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
