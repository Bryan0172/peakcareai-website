import { createContext, useContext, useState } from 'react'
import en from '../i18n/en'
import de from '../i18n/de'
import bg from '../i18n/bg'

// 02.12.2026 (BG-Umbau Stufe 1): Bulgarisch als dritte Sprache. Umschaltung im Browser,
// keine eigenen /bg/-Adressen. Unbekannte Sprachen fallen auf Englisch zurueck.
const translations = { en, de, bg }
export const LANGS = ['de', 'en', 'bg']

// 03.12.2026 (P1, Fehler „Menue in falscher Sprache auf /briefing-zapisvane“): Sprachgebundene Adressen
// bestimmen die Sprache selbst, beim Direktaufruf, nach Neuladen und beim Wechsel per Link.
// Gilt fuer Briefing-Anmeldung und Branchenbriefings je Sprache. Alle anderen Adressen folgen der Wahl.
export function langForPath(pathname = '') {
  const p = (pathname || '').replace(/\/+$/, '')
  if (p === '/briefing-anmeldung' || p.startsWith('/blog/branchenbriefing-')) return 'de'
  if (p === '/briefing-signup' || p.startsWith('/blog/industry-briefing-')) return 'en'
  if (p === '/briefing-zapisvane' || p.startsWith('/blog/branshov-obzor-')) return 'bg'
  return null
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const fromPath = typeof window !== 'undefined' ? langForPath(window.location.pathname) : null
    if (fromPath) {
      try { localStorage.setItem('lang', fromPath) } catch (e) { /* noop */ }
      return fromPath
    }
    const saved = localStorage.getItem('lang')
    if (LANGS.includes(saved)) return saved
    // Auto-detect browser language
    const browser = navigator.language?.slice(0, 2)
    return LANGS.includes(browser) ? browser : 'en'
  })

  const switchLang = (l) => {
    const next = LANGS.includes(l) ? l : 'en'
    setLang(next)
    try { localStorage.setItem('lang', next) } catch (e) { /* noop */ }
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
