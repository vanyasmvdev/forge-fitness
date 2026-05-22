import { useState } from 'react'
import { User } from 'lucide-react'
import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

// Photos stay here (parallel to translations.trainers.items order)
const TRAINER_PHOTOS = [
  '/trainers/andrei.jpg',
  '/trainers/elena.jpg',
  '/trainers/victor.jpg',
  '/trainers/maria.jpg',
]

function TrainerCard({ name, specialty, experience, photo, imgAltSuffix }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="group">
      {/* Photo — portrait 3:4, grayscale → colour on hover */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl mb-4 bg-surface">
        {imgError ? (
          <div className="w-full h-full flex items-center justify-center">
            <User size={48} className="text-muted" strokeWidth={1} />
          </div>
        ) : (
          <img
            src={photo}
            alt={`${name} — ${specialty}, ${imgAltSuffix}`}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover
                       grayscale group-hover:grayscale-0
                       scale-100 group-hover:scale-105
                       transition-all duration-500 ease-out"
          />
        )}
      </div>

      {/* Info */}
      <h3 className="font-heading font-bold text-text text-base leading-snug">
        {name}
      </h3>
      <p className="font-body text-sm text-accent mt-1">
        {specialty}
      </p>
      <p className="font-body text-xs text-muted mt-1">
        {experience}
      </p>
    </div>
  )
}

export default function Trainers() {
  const { t } = useLanguage()
  const imgAltSuffix = t('trainers.imgAltSuffix')

  return (
    <section id="trainers" className="bg-bg py-20 sm:py-28 scroll-mt-16">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent mb-4">
              {t('trainers.eyebrow')}
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-text mb-4">
              {t('trainers.heading')}
            </h2>
            <p className="font-body text-muted text-base sm:text-lg max-w-md mx-auto">
              {t('trainers.subtext')}
            </p>
          </div>

          {/* Card grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t('trainers.items').map((trainer, i) => (
              <TrainerCard
                key={trainer.name}
                {...trainer}
                photo={TRAINER_PHOTOS[i]}
                imgAltSuffix={imgAltSuffix}
              />
            ))}
          </div>

        </div>
      </Reveal>
    </section>
  )
}
