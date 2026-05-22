import { Star } from 'lucide-react'
import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

function TestimonialCard({ text, name, info }) {
  return (
    <div className="flex flex-col bg-bg border border-white/10 rounded-xl p-8">
      {/* 5 filled stars */}
      <div className="flex gap-1 mb-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} className="text-accent" fill="currentColor" strokeWidth={0} />
        ))}
      </div>

      {/* Quote — flex-1 keeps the attribution anchored to the bottom */}
      <p className="font-body text-base text-text/90 leading-relaxed flex-1 mb-8">
        {text}
      </p>

      {/* Attribution */}
      <div>
        <p className="font-heading font-bold text-sm text-text">{name}</p>
        <p className="font-body text-xs text-muted mt-1">{info}</p>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const { t } = useLanguage()

  return (
    <section className="bg-surface py-20 sm:py-28">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent mb-4">
              {t('testimonials.eyebrow')}
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-text">
              {t('testimonials.heading')}
            </h2>
          </div>

          {/* Card row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t('testimonials.items').map((item, i) => (
              <TestimonialCard key={i} {...item} />
            ))}
          </div>

        </div>
      </Reveal>
    </section>
  )
}
