import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from './translations'

// ── Config ────────────────────────────────────────────────────────────────────
const SUPPORTED  = ['ro', 'ru', 'en']
const DEFAULT    = 'ro'
const STORAGE_KEY = 'forge_lang'
// ─────────────────────────────────────────────────────────────────────────────

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    // Read from localStorage on first render; fall back to default
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return SUPPORTED.includes(saved) ? saved : DEFAULT
    } catch {
      return DEFAULT
    }
  })

  // Keep <html lang> in sync whenever the language changes
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (newLang) => {
    if (!SUPPORTED.includes(newLang)) return
    setLangState(newLang)
    try { localStorage.setItem(STORAGE_KEY, newLang) } catch {}
  }

  // t('hero.headline') — dot-notation lookup; returns strings, arrays, or objects.
  // Falls back to the key itself if a path is missing (makes typos easy to spot).
  const t = (key) =>
    key.split('.').reduce((obj, segment) => obj?.[segment], translations[lang]) ?? key

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

// useLanguage() returns { lang, setLang, t }
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
