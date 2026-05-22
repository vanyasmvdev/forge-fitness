import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

export default function Stats() {
  const { t } = useLanguage()

  return (
    <section className="bg-surface py-12 sm:py-16">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-0 md:divide-x md:divide-white/10">
            {t('stats.items').map(({ number, label }, i) => (
              <div key={i} className="flex flex-col items-center md:px-8">
                {/* Fixed-height zone keeps every number on the same baseline */}
                <div className="h-12 sm:h-14 lg:h-16 flex items-center justify-center">
                  <span className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-accent leading-none whitespace-nowrap">
                    {number}
                  </span>
                </div>
                {/* Label always starts at the same vertical position; may wrap */}
                <span className="font-body text-xs uppercase tracking-[0.15em] text-muted text-center leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
