import { useState, useEffect } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

// Inline SVG social icons — lucide-react does not include brand icons
function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" strokeWidth="2"/>
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
      <path d="m10 15 5-3-5-3z"/>
    </svg>
  )
}

// RO / RU / EN toggle — active language shown in accent colour
function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()
  return (
    <div className="flex items-center gap-0.5">
      {['ro', 'ru', 'en'].map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span className="text-white/20 mx-1 text-xs select-none">·</span>}
          <button
            onClick={() => setLang(code)}
            aria-current={lang === code ? 'true' : undefined}
            className={`font-heading font-bold text-xs uppercase tracking-widest px-1 py-0.5
                        transition-colors duration-200 ${
                          lang === code ? 'text-accent' : 'text-muted hover:text-text'
                        }`}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  )
}

// Phone number is unchanged across all languages (per i18n constraints)
const PHONE = '+373 22 123 456'

export default function Header() {
  const { t } = useLanguage()
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  // Nav links built from translations so labels switch instantly with language
  const navLinks = [
    { label: t('nav.programs'),   href: '#programs'   },
    { label: t('nav.trainers'),   href: '#trainers'   },
    { label: t('nav.membership'), href: '#membership' },
    { label: t('nav.faq'),        href: '#faq'        },
    { label: t('nav.contact'),    href: '#contact'    },
  ]

  // Switch from transparent to solid when user scrolls past 20 px
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Lock body scroll while mobile overlay is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close overlay if the viewport is resized to desktop width
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return (
    <>
      {/* ── Sticky bar ─────────────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-surface/90 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

          {/* Logo — scrolls to top */}
          <a
            href="#"
            className="font-heading font-black text-xl uppercase tracking-widest text-text hover:text-accent transition-colors duration-200"
          >
            FORGE
          </a>

          {/* Desktop nav links — gap-5 at md keeps RO/RU labels from crowding; widens at lg */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-8">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-sm text-muted hover:text-text transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop: language switcher + CTA | Mobile: hamburger */}
          <div className="flex items-center gap-5">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>

            <a
              href="#contact"
              className="hidden md:inline-flex items-center px-5 py-2 bg-accent text-bg font-heading font-bold text-sm uppercase tracking-wider rounded hover:brightness-110 transition-all duration-200 whitespace-nowrap"
            >
              {t('nav.cta')}
            </a>

            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 -mr-2 text-text"
              aria-label={t('nav.openMenu')}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="2" y1="5"  x2="20" y2="5"  />
                <line x1="2" y1="11" x2="20" y2="11" />
                <line x1="2" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>

        </div>
      </header>

      {/* ── Mobile full-screen overlay ──────────────────────────────────────── */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-bg flex flex-col px-6 pb-8">
          {/* Top row mirrors the main header */}
          <div className="h-16 flex items-center justify-between">
            <a href="#" className="font-heading font-black text-xl uppercase tracking-widest text-text">
              FORGE
            </a>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 -mr-2 text-muted hover:text-text transition-colors"
              aria-label={t('nav.closeMenu')}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="3"  x2="19" y2="19" />
                <line x1="19" y1="3" x2="3"  y2="19" />
              </svg>
            </button>
          </div>

          {/* Nav links — large Archivo, with contact info anchored below */}
          <nav className="flex flex-col gap-1 mt-8 flex-1">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="font-heading font-black text-4xl uppercase text-text hover:text-accent transition-colors duration-200 py-3 border-b border-white/5"
              >
                {label}
              </a>
            ))}

            {/* Info block — mt-auto pushes it to the bottom of the nav column */}
            <div className="mt-auto pt-8 border-t border-white/10">
              {/* Language switcher */}
              <div className="mb-6">
                <LanguageSwitcher />
              </div>

              {/* Phone + hours */}
              <p className="font-body text-sm text-muted mb-1">{PHONE}</p>
              <p className="font-body text-xs text-muted mb-5">{t('nav.hours')}</p>

              {/* Social icons */}
              <div className="flex gap-5">
                <a href="#" aria-label="Instagram"
                  className="text-muted hover:text-accent transition-colors duration-200">
                  <InstagramIcon />
                </a>
                <a href="#" aria-label="Facebook"
                  className="text-muted hover:text-accent transition-colors duration-200">
                  <FacebookIcon />
                </a>
                <a href="#" aria-label="YouTube"
                  className="text-muted hover:text-accent transition-colors duration-200">
                  <YouTubeIcon />
                </a>
              </div>
            </div>
          </nav>

          {/* CTA anchored to the bottom */}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-8 block w-full text-center py-4 bg-accent text-bg font-heading font-bold uppercase tracking-wider rounded hover:brightness-110 transition-all duration-200"
          >
            {t('nav.cta')}
          </a>
        </div>
      )}
    </>
  )
}
