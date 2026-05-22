import { GraduationCap, TrendingUp, Award, Users } from 'lucide-react'
import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

// Icons stay here (parallel to translations.whyForge.reasons order)
const REASON_ICONS = [GraduationCap, TrendingUp, Award, Users]

export default function WhyForge() {
  const { t } = useLanguage()

  return (
    <section className="bg-surface py-20 sm:py-28">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-14 lg:gap-24 lg:items-center">

            {/* ── Left column ─────────────────────────────────────────────────── */}
            <div className="flex flex-col items-start gap-6">
              <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent">
                {t('whyForge.eyebrow')}
              </p>
              <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-text leading-tight">
                {t('whyForge.heading')}
              </h2>
              <p className="font-body text-muted leading-relaxed text-base sm:text-lg">
                {t('whyForge.body')}
              </p>
              <a
                href="#contact"
                className="mt-2 w-full sm:w-auto px-8 py-4 bg-accent text-bg font-heading font-bold
                           text-sm uppercase tracking-wider rounded text-center
                           hover:brightness-110 active:scale-95 transition-all duration-200"
              >
                {t('whyForge.cta')}
              </a>
            </div>

            {/* ── Right column — plain list ────────────────────────────────────── */}
            <ul className="divide-y divide-white/10">
              {t('whyForge.reasons').map(({ title, desc }, i) => {
                const Icon = REASON_ICONS[i]
                return (
                  <li key={i} className="flex gap-5 py-7 first:pt-0 last:pb-0">
                    <div className="shrink-0 mt-0.5">
                      <Icon size={22} className="text-accent" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-text mb-1">
                        {title}
                      </h3>
                      <p className="font-body text-sm text-muted leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>

          </div>
        </div>
      </Reveal>
    </section>
  )
}
