import { useLanguage } from '../i18n/LanguageContext'

// Fixed bottom bar, mobile only (hidden on sm and up).
// Gives users a persistent one-tap path to the contact/booking section.
export default function MobileCTABar() {
  const { t } = useLanguage()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-surface/95 backdrop-blur-md border-t border-white/10 px-4 py-3">
      <a
        href="#contact"
        className="block w-full text-center py-3.5 bg-accent text-bg font-heading font-bold
                   text-sm uppercase tracking-wider rounded
                   hover:brightness-110 active:scale-95 transition-all duration-200"
      >
        {t('hero.ctaPrimary')}
      </a>
    </div>
  )
}
