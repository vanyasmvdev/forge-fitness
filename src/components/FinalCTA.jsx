import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

export default function FinalCTA() {
  const { t } = useLanguage()

  return (
    <section className="bg-accent py-20 sm:py-28">
      <Reveal>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-6">

          {/* Headline */}
          <h2 className="font-heading font-black text-bg leading-tight
                         text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            {t('finalCta.headline')}
          </h2>

          {/* Subline — same dark colour, reduced size and weight for hierarchy */}
          <p className="font-body text-bg/80 text-base sm:text-lg leading-relaxed max-w-md">
            {t('finalCta.subline')}
          </p>

          {/* Inverted button — dark on the lime background */}
          <a
            href="#contact"
            className="mt-2 px-10 py-4 bg-bg text-text font-heading font-bold text-sm uppercase
                       tracking-wider rounded hover:bg-surface active:scale-95 transition-all duration-200"
          >
            {t('finalCta.cta')}
          </a>

          {/* Fine print */}
          <p className="font-body text-xs text-bg/60">
            {t('finalCta.footnote')}
          </p>

        </div>
      </Reveal>
    </section>
  )
}
