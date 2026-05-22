import { Dumbbell, Activity, UserCheck, Users, Flame, Wind } from 'lucide-react'
import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

// Icons stay here (parallel to translations.programs.items order)
const ICONS = [Dumbbell, Activity, UserCheck, Users, Flame, Wind]

export default function Programs() {
  const { t } = useLanguage()

  return (
    <section id="programs" className="bg-bg py-20 sm:py-28 scroll-mt-16">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent mb-4">
              {t('programs.eyebrow')}
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-text">
              {t('programs.heading')}
            </h2>
          </div>

          {/* Card grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t('programs.items').map(({ title, desc }, i) => {
              const Icon = ICONS[i]
              return (
                <div
                  key={i}
                  className="group bg-surface border border-white/10 rounded-xl p-8
                             transition-all duration-300
                             hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-black/40"
                >
                  <div className="mb-5">
                    <Icon size={28} className="text-accent" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-text mb-2">
                    {title}
                  </h3>
                  <p className="font-body text-sm text-muted leading-relaxed">
                    {desc}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </Reveal>
    </section>
  )
}
