import { useLanguage } from '../i18n/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center">

      {/* Layer 1 — base gradient (always visible, acts as fallback) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a08] via-bg to-bg" />

      {/* Layer 2 — hero photo; hidden via onError if /hero.jpg is missing */}
      <img
        src="/hero.jpg"
        alt={t('hero.imgAlt')}
        onError={(e) => { e.target.style.display = 'none' }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Layer 3 — directional overlay: darker on the left (text side) */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg/90 via-bg/70 to-bg/30" />

      {/* ── Content ──────────────────────────────────────────────────────────── */}
      {/* pt-20 clears the 64 px fixed header with breathing room */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">

          {/* Eyebrow */}
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-muted mb-6">
            <span className="text-accent mr-2">●</span>
            {t('hero.eyebrow')}
          </p>

          {/* Headline — break-words lets "ANTRENEAZĂ-TE" split on very small screens */}
          <h1 className="font-heading font-black uppercase leading-none tracking-tight text-text mb-6
                         [word-spacing:0.2em] break-words text-5xl sm:text-6xl md:text-7xl lg:text-[6rem]">
            {t('hero.headline')}
          </h1>

          {/* Subtext */}
          <p className="font-body text-muted leading-relaxed mb-10 max-w-[600px] mx-auto md:mx-0
                        text-base sm:text-lg">
            {t('hero.subtext')}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center md:items-start">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-accent text-bg font-heading font-bold text-sm
                         uppercase tracking-wider rounded text-center
                         hover:brightness-110 active:scale-95 transition-all duration-200"
            >
              {t('hero.ctaPrimary')}
            </a>
            <a
              href="#programs"
              className="w-full sm:w-auto px-8 py-4 border border-text/30 text-text font-heading
                         font-bold text-sm uppercase tracking-wider rounded text-center
                         hover:border-text/70 hover:bg-white/5 active:scale-95 transition-all duration-200"
            >
              {t('hero.ctaSecondary')}
            </a>
          </div>

          {/* Trust line */}
          <p className="font-body text-xs text-muted">
            {t('hero.trust')}
          </p>

        </div>
      </div>

    </section>
  )
}
