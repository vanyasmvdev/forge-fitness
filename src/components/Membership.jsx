import { Check } from 'lucide-react'
import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

// Which plan is featured and which gets the badge (parallel to translations.membership.plans order)
const PLAN_META = [
  { featured: false, hasBadge: false },
  { featured: true,  hasBadge: true  },
  { featured: false, hasBadge: false },
]

function PricingCard({ name, price, unit, featured, badge, cta, features }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl p-8
        ${featured
          ? 'bg-bg border-2 border-accent md:scale-[1.05] z-10 shadow-2xl shadow-black/60'
          : 'bg-bg border border-white/10'
        }`}
    >
      {/* Badge floats above the card top edge */}
      {badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5
                        bg-accent text-bg font-heading font-bold text-xs uppercase
                        tracking-wider rounded-full whitespace-nowrap">
          {badge}
        </div>
      )}

      {/* Plan name */}
      <h3 className="font-heading font-bold text-lg text-text mb-5">
        {name}
      </h3>

      {/* Price */}
      <div className="flex items-baseline gap-1.5 mb-8">
        <span className="font-heading font-black text-5xl text-text leading-none">
          {price}
        </span>
        <span className="font-body text-sm text-muted">
          {unit}
        </span>
      </div>

      {/* Feature list — flex-1 pushes the button to the bottom */}
      <ul className="flex-1 space-y-3.5 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check size={15} className="text-accent shrink-0 mt-px" strokeWidth={2.5} />
            <span className="font-body text-sm text-muted leading-snug">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA button */}
      {featured ? (
        <a
          href="#"
          className="block w-full text-center py-3.5 bg-accent text-bg font-heading font-bold
                     text-sm uppercase tracking-wider rounded
                     hover:brightness-110 active:scale-95 transition-all duration-200"
        >
          {cta}
        </a>
      ) : (
        <a
          href="#"
          className="block w-full text-center py-3.5 border border-text/30 text-text font-heading
                     font-bold text-sm uppercase tracking-wider rounded
                     hover:border-text/60 hover:bg-white/5 active:scale-95 transition-all duration-200"
        >
          {cta}
        </a>
      )}
    </div>
  )
}

export default function Membership() {
  const { t } = useLanguage()
  const badgeLabel = t('membership.badge')
  const ctaLabel   = t('membership.cta')
  const unitLabel  = t('membership.unit')

  return (
    <section id="membership" className="bg-surface py-20 sm:py-28 scroll-mt-16">
      <Reveal>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent mb-4">
              {t('membership.eyebrow')}
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-text">
              {t('membership.heading')}
            </h2>
          </div>

          {/* Pricing grid — extra top padding gives the featured badge room to breathe */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center pt-6">
            {t('membership.plans').map((plan, i) => (
              <PricingCard
                key={plan.name}
                name={plan.name}
                price={plan.price}
                unit={unitLabel}
                featured={PLAN_META[i].featured}
                badge={PLAN_META[i].hasBadge ? badgeLabel : null}
                cta={ctaLabel}
                features={plan.features}
              />
            ))}
          </div>

          {/* Footnote */}
          <p className="text-center font-body text-sm text-muted mt-12">
            {t('membership.footnote')}
          </p>

        </div>
      </Reveal>
    </section>
  )
}
