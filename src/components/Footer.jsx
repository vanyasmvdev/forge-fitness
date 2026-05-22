import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

// lucide-react removed brand/logo icons — using inline SVG instead (see CLAUDE.md)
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

// Social icons are non-translatable structural data
const SOCIAL = [
  { Icon: InstagramIcon, href: '#', label: 'Instagram' },
  { Icon: FacebookIcon,  href: '#', label: 'Facebook'  },
  { Icon: YouTubeIcon,   href: '#', label: 'YouTube'   },
]

// Address, phone, email never change across languages
const VISIT = [
  { text: 'str. Ștefan cel Mare 132, Chișinău', href: null                     },
  { text: '+373 22 123 456',                     href: 'tel:+37322123456'       },
  { text: 'hello@forge.md',                      href: 'mailto:hello@forge.md' },
]

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-surface">
      <Reveal>
        {/* pb-24 on mobile creates clearance above the sticky MobileCTABar (~74px) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-24 sm:pb-8">

          {/* ── Upper area ──────────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12">

            {/* Brand block */}
            <div>
              <a
                href="#"
                className="font-heading font-black text-2xl uppercase tracking-widest text-text
                           hover:text-accent transition-colors duration-200"
              >
                FORGE
              </a>
              <p className="font-heading font-bold text-accent mt-2 text-sm">
                {t('footer.tagline')}
              </p>
              <p className="font-body text-sm text-muted mt-2 max-w-xs leading-relaxed">
                {t('footer.desc')}
              </p>

              {/* Social icons */}
              <div className="flex gap-5 mt-6">
                {SOCIAL.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="text-muted hover:text-accent transition-colors duration-200"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Explore links */}
            <div>
              <h4 className="font-heading font-bold text-xs uppercase tracking-[0.15em] text-text mb-5">
                {t('footer.exploreHeading')}
              </h4>
              <ul className="space-y-3">
                {t('footer.explore').map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="font-body text-sm text-muted hover:text-text transition-colors duration-200"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visit details */}
            <div>
              <h4 className="font-heading font-bold text-xs uppercase tracking-[0.15em] text-text mb-5">
                {t('footer.visitHeading')}
              </h4>
              <ul className="space-y-3">
                {VISIT.map(({ text, href }) => (
                  <li key={text}>
                    {href ? (
                      <a
                        href={href}
                        className="font-body text-sm text-muted hover:text-text transition-colors duration-200"
                      >
                        {text}
                      </a>
                    ) : (
                      <span className="font-body text-sm text-muted">{text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* ── Bottom bar ───────────────────────────────────────────────────── */}
          <div className="border-t border-white/10 mt-14 pt-6">
            <p className="font-body text-xs text-muted">
              {t('footer.copyright')}
            </p>
          </div>

        </div>
      </Reveal>
    </footer>
  )
}
