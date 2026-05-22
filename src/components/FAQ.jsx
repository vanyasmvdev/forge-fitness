import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

export default function FAQ() {
  const { t } = useLanguage()
  // Index of the currently open item; null = all closed. First item open by default.
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => setOpenIndex(openIndex === index ? null : index)

  return (
    <section id="faq" className="bg-bg py-20 sm:py-28 scroll-mt-16">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent mb-4">
              {t('faq.eyebrow')}
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-text">
              {t('faq.heading')}
            </h2>
          </div>

          {/* Accordion — constrained width, centered */}
          <div className="max-w-3xl mx-auto divide-y divide-white/10">
            {t('faq.items').map(({ q, a }, index) => {
              const isOpen = openIndex === index
              return (
                <div key={index}>

                  {/* Clickable question row */}
                  <button
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left
                               focus:outline-none focus-visible:text-accent"
                  >
                    <span
                      className={`font-heading font-bold text-base sm:text-lg transition-colors duration-200 ${
                        isOpen ? 'text-text' : 'text-text/75'
                      }`}
                    >
                      {q}
                    </span>
                    {/* Chevron rotates 180° when open */}
                    <ChevronDown
                      size={20}
                      strokeWidth={2}
                      className={`shrink-0 text-muted transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Answer — CSS grid trick: animates from 0fr → 1fr for smooth height */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="font-body text-sm sm:text-base text-muted leading-relaxed pb-5 pr-8">
                        {a}
                      </p>
                    </div>
                  </div>

                </div>
              )
            })}
          </div>

        </div>
      </Reveal>
    </section>
  )
}
