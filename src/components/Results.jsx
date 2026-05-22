import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

export default function Results() {
  const { t } = useLanguage()

  return (
    <section className="bg-bg py-20 sm:py-28">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent mb-4">
              {t('results.eyebrow')}
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-text">
              {t('results.heading')}
            </h2>
          </div>

          {/* Featured quote — the visual centrepiece */}
          <div className="max-w-2xl mx-auto text-center mb-20">
            <div
              className="font-heading font-black text-accent leading-none select-none mb-2"
              style={{ fontSize: '5rem' }}
              aria-hidden="true"
            >
              &ldquo;
            </div>
            <p className="font-heading font-bold text-xl sm:text-2xl text-text leading-snug">
              {t('results.quoteText')}
            </p>
            <p className="font-body text-sm text-muted mt-5">
              {t('results.quoteAuthor')}
            </p>
          </div>

          {/* Three proof points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 text-center items-start max-w-4xl mx-auto">
            {t('results.proof').map(({ stat, sentence }, i) => (
              <div key={i}>
                {/* Fixed-height zone: tall enough for 2-line RO/RU values at each breakpoint.
                    Vertical centering keeps single-line stats ("87%") at the same midpoint
                    as two-line stats ("12 săptămâni"), so all sentences start at the same y. */}
                <div className="flex items-center justify-center sm:min-h-[72px] lg:min-h-[96px] mb-4">
                  <p className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-accent leading-none [word-spacing:0.1em]">
                    {stat}
                  </p>
                </div>
                <p className="font-body text-sm text-muted leading-relaxed">
                  {sentence}
                </p>
              </div>
            ))}
          </div>

        </div>
      </Reveal>
    </section>
  )
}
