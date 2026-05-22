import { useState } from 'react'
import { MapPin, Clock, Phone, Mail, ChevronDown } from 'lucide-react'
import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

// Coordinates 47.0245,28.8322 pin the central boulevard in Chișinău city centre
const MAP_SRC =
  'https://maps.google.com/maps?q=47.0245,28.8322&output=embed&z=15'

// Shared input class — dark surface, accent focus ring
const inputClass =
  'w-full bg-surface border border-white/10 rounded-lg px-4 py-3 font-body text-sm text-text ' +
  'placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-200'

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm]           = useState({ name: '', phone: '', program: '' })
  const [errors, setErrors]       = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Address, phone, email never change; hours is translated
  const LOCATION = [
    { icon: MapPin, text: 'str. Ștefan cel Mare 132, Chișinău' },
    { icon: Clock,  text: t('contact.hours') },
    { icon: Phone,  text: '+373 22 123 456' },
    { icon: Mail,   text: 'hello@forge.md' },
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {
      name:  !form.name.trim(),
      phone: !form.phone.trim(),
    }
    if (newErrors.name || newErrors.phone) {
      setErrors(newErrors)
      return
    }
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-bg py-20 sm:py-28 scroll-mt-16">
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="text-center mb-14">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent mb-4">
              {t('contact.eyebrow')}
            </p>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-text">
              {t('contact.heading')}
            </h2>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* ── LEFT: Form ──────────────────────────────────────────────────── */}
            <div>
              <h3 className="font-heading font-bold text-xl text-text mb-8">
                {t('contact.formHeading')}
              </h3>

              {submitted ? (
                // Success state — replaces the form
                <div className="bg-surface border border-accent/30 rounded-xl px-8 py-10 text-center">
                  <p className="font-body text-base text-text leading-relaxed">
                    {t('contact.success')}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t('contact.namePlaceholder')}
                      aria-label={t('contact.nameLabel')}
                      className={`${inputClass} ${errors.name ? 'border-red-500' : ''}`}
                    />
                    {errors.name && (
                      <p className="font-body text-xs text-red-400 mt-1.5">{t('contact.errorName')}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t('contact.phonePlaceholder')}
                      aria-label={t('contact.phoneLabel')}
                      className={`${inputClass} ${errors.phone ? 'border-red-500' : ''}`}
                    />
                    {errors.phone && (
                      <p className="font-body text-xs text-red-400 mt-1.5">{t('contact.errorPhone')}</p>
                    )}
                  </div>

                  {/* Program — custom select with chevron */}
                  <div className="relative">
                    <select
                      name="program"
                      value={form.program}
                      onChange={handleChange}
                      aria-label={t('contact.programLabel')}
                      className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                    >
                      <option value="" disabled>{t('contact.programDefault')}</option>
                      {t('contact.programs').map((p, i) => (
                        <option key={i} value={p}>{p}</option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                      strokeWidth={2}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="mt-2 w-full py-4 bg-accent text-bg font-heading font-bold text-sm
                               uppercase tracking-wider rounded hover:brightness-110
                               active:scale-95 transition-all duration-200"
                  >
                    {t('contact.submit')}
                  </button>

                </form>
              )}
            </div>

            {/* ── RIGHT: Location info + map ───────────────────────────────────── */}
            <div>
              <ul className="space-y-5 mb-8">
                {LOCATION.map(({ icon: Icon, text }, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Icon size={17} className="text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="font-body text-sm text-muted leading-snug">{text}</span>
                  </li>
                ))}
              </ul>

              {/* Embedded map */}
              <div className="rounded-xl overflow-hidden h-64 sm:h-72">
                <iframe
                  src={MAP_SRC}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={t('contact.mapTitle')}
                />
              </div>
            </div>

          </div>
        </div>
      </Reveal>
    </section>
  )
}
