/**
 * FORGE — full translation table.
 * Keys are identical across all three languages.
 * Unchanged across all languages: "FORGE" brand name, phone, email, street address.
 * Arrays are returned as-is by the t() helper; components map over them normally.
 */

export const translations = {
  // ─── ENGLISH ───────────────────────────────────────────────────────────────
  en: {
    nav: {
      programs:  'Programs',
      trainers:  'Trainers',
      membership:'Membership',
      faq:       'FAQ',
      contact:   'Contact',
      cta:       'Free Trial',
      openMenu:  'Open navigation menu',
      closeMenu: 'Close navigation menu',
      hours:     'Mon–Fri 7:00–23:00 · Sat–Sun 9:00–21:00',
    },

    hero: {
      eyebrow:      'PREMIUM STRENGTH & PERFORMANCE — CHIȘINĂU',
      headline:     'TRAIN WITH INTENT',
      subtext:      'Strength, conditioning and expert coaching for people who want real results — not just a membership card.',
      ctaPrimary:   'Book a free trial',
      ctaSecondary: 'Explore programs',
      trust:        'Free first session · No card required · Coaches included',
      imgAlt:       'Athletes training on the FORGE gym floor in Chișinău',
    },

    stats: {
      items: [
        { number: '1,200+',   label: 'Active members'    },
        { number: '15',       label: 'Certified coaches'  },
        { number: '7',        label: 'Training programs'  },
        { number: '1,500 m²', label: 'Training floor'     },
      ],
    },

    programs: {
      eyebrow: 'WHAT WE OFFER',
      heading: 'Training programs for every goal',
      items: [
        { title: 'Strength & Conditioning',  desc: 'Build raw strength with barbells, racks and structured progression.' },
        { title: 'Functional Training',       desc: 'Move better in daily life with full-body, practical workouts.' },
        { title: 'Personal Coaching',         desc: 'One-on-one programming and form correction with a dedicated coach.' },
        { title: 'Group Classes',             desc: 'High-energy sessions that keep you consistent and motivated.' },
        { title: 'Boxing & HIIT',             desc: 'Fast, intense rounds for fat loss and serious conditioning.' },
        { title: 'Mobility & Recovery',       desc: 'Stretch, recover and protect your joints for the long run.' },
      ],
    },

    whyForge: {
      eyebrow: 'WHY FORGE',
      heading: 'More than a gym membership',
      body:    'Most gyms sell you access and leave you alone. FORGE gives you structure, coaching and a room full of people training with the same intent as you.',
      cta:     'Book a free trial',
      reasons: [
        { title: 'Coaching included, not extra',    desc: 'Every membership comes with real coach time, not just a key card.' },
        { title: 'Programs for your level',          desc: 'From your first session to competition prep, the plan fits where you are.' },
        { title: 'Professional-grade equipment',    desc: 'Premium racks, free weights and machines, maintained and ready.' },
        { title: 'A community that shows up',        desc: 'A serious, supportive crowd that keeps you accountable.' },
      ],
    },

    trainers: {
      eyebrow:       'THE TEAM',
      heading:       'Meet your coaches',
      subtext:       'Certified, experienced, and invested in your progress.',
      imgAltSuffix:  'coach at FORGE',
      items: [
        { name: 'Andrei Munteanu', specialty: 'Strength & Conditioning',    experience: '8 years experience' },
        { name: 'Elena Rusu',      specialty: 'Functional & Mobility',       experience: '6 years experience' },
        { name: 'Victor Cojocaru', specialty: 'Boxing & HIIT',               experience: '10 years experience' },
        { name: 'Maria Lungu',     specialty: 'Group Classes & Nutrition',   experience: '5 years experience' },
      ],
    },

    membership: {
      eyebrow:  'MEMBERSHIP',
      heading:  'Choose your plan',
      footnote: 'Not sure which plan? Start with a free trial — no card required.',
      unit:     'MDL / mo',
      badge:    'Most popular',
      cta:      'Get started',
      plans: [
        {
          name: 'Starter', price: '690',
          features: [
            'Full gym access, 7:00–23:00',
            'All group classes included',
            'Locker & shower access',
            'Mobile app & workout tracking',
          ],
        },
        {
          name: 'Performance', price: '1,190',
          features: [
            'Everything in Starter',
            '4 personal coaching sessions / month',
            'Personalised training program',
            'Progress check-in every 6 weeks',
          ],
        },
        {
          name: 'Elite', price: '1,890',
          features: [
            'Everything in Performance',
            'Unlimited personal coaching',
            'Custom nutrition plan',
            'Priority recovery zone access',
          ],
        },
      ],
    },

    results: {
      eyebrow:     'RESULTS',
      heading:     'Progress you can measure',
      quoteText:   'My coach re-checks my numbers every six weeks. Seeing the progress on paper is what keeps me coming back.',
      quoteAuthor: '— Daniela Popescu, member since 2024',
      proof: [
        { stat: '87%',      sentence: 'of members still train 3+ times a week after their first two months.' },
        { stat: '12 weeks', sentence: 'average time to complete a first personalised program.' },
        { stat: '6 weeks',  sentence: 'how often your coach re-measures your progress, free of charge.' },
      ],
    },

    testimonials: {
      eyebrow: 'TESTIMONIALS',
      heading: 'What our members say',
      items: [
        {
          text: '"I signed up for the free trial expecting a hard sell. Instead I got a real program and a coach who knew my name. Six months later, this is just part of my week."',
          name: 'Mihai T.', info: '29 — Strength & Conditioning',
        },
        {
          text: '"I\'d quit two gyms before FORGE because I always trained alone and lost motivation. The classes here actually keep me consistent — I haven\'t missed a week."',
          name: 'Ana C.', info: '34 — Group Classes',
        },
        {
          text: '"I came in with a bad back and zero confidence. My coach built everything around that. I\'m training properly again for the first time in years."',
          name: 'Sergiu D.', info: '41 — Personal Coaching',
        },
      ],
    },

    faq: {
      eyebrow: 'FAQ',
      heading: 'Questions, answered',
      items: [
        {
          q: 'What happens during the free trial?',
          a: "You get a full session on the real training floor with a coach. They'll walk you through the equipment, talk through your goals, and build a simple starting plan. No commitment, no card needed.",
        },
        {
          q: "I'm a complete beginner — is that okay?",
          a: 'Absolutely. Most of our members started with little or no experience. Every program scales to your level, and your coach makes sure you train safely from day one.',
        },
        {
          q: 'Do I need to book classes in advance?',
          a: 'Group classes can be reserved through the FORGE app to guarantee a spot. Open gym access is available anytime during opening hours — no booking required.',
        },
        {
          q: 'Can I freeze my membership?',
          a: 'Yes. Any plan can be paused for up to 8 weeks per year — for travel, injury, or a busy stretch — without losing your rate.',
        },
        {
          q: 'Where exactly are you located?',
          a: 'FORGE is at str. Ștefan cel Mare 132, in central Chișinău, with easy access by car and public transport.',
        },
        {
          q: 'What facilities are available?',
          a: 'Showers, secure lockers, changing rooms and a dedicated recovery zone. Parking is available directly next to the building.',
        },
      ],
    },

    finalCta: {
      headline: 'Your first session is free.',
      subline:  "The hardest part is showing up. We'll handle the rest.",
      cta:      'Book your free trial',
      footnote: 'No card required · Free coaching included',
    },

    contact: {
      eyebrow:          'VISIT US',
      heading:          'Find us in Chișinău',
      formHeading:      'Request your free session',
      namePlaceholder:  'Your name',
      nameLabel:        'Your name',
      phonePlaceholder: 'Your phone number',
      phoneLabel:       'Your phone number',
      programDefault:   'Select a program',
      programLabel:     'Select a training program',
      submit:           'Book my free trial',
      success:          "Thanks! We'll call you within one business day to set up your session.",
      errorName:        'Please enter your name.',
      errorPhone:       'Please enter your phone number.',
      hours:            'Mon–Fri 7:00–23:00 · Sat–Sun 9:00–21:00',
      mapTitle:         'FORGE gym location',
      programs: [
        'Strength & Conditioning',
        'Functional Training',
        'Personal Coaching',
        'Group Classes',
        'Boxing & HIIT',
        'Mobility & Recovery',
        'Not sure yet',
      ],
    },

    footer: {
      tagline:        'Train with intent.',
      desc:           'Premium strength & performance gym in Chișinău.',
      exploreHeading: 'Explore',
      visitHeading:   'Visit',
      copyright:      '© 2026 FORGE. All rights reserved.',
      explore: [
        { label: 'Programs',   href: '#programs'   },
        { label: 'Trainers',   href: '#trainers'   },
        { label: 'Membership', href: '#membership' },
        { label: 'FAQ',        href: '#faq'        },
        { label: 'Contact',    href: '#contact'    },
      ],
    },
  },

  // ─── ROMÂNĂ ────────────────────────────────────────────────────────────────
  ro: {
    nav: {
      programs:  'Programe',
      trainers:  'Antrenori',
      membership:'Abonamente',
      faq:       'Întrebări',
      contact:   'Contact',
      cta:       'Sesiune gratuită',
      openMenu:  'Deschide meniul de navigare',
      closeMenu: 'Închide meniul de navigare',
      hours:     'Lun–Vin 7:00–23:00 · Sâm–Dum 9:00–21:00',
    },

    hero: {
      eyebrow:      'FORȚĂ ȘI PERFORMANȚĂ PREMIUM — CHIȘINĂU',
      headline:     'ANTRENEAZĂ-TE CU INTENȚIE',
      subtext:      'Forță, condiție fizică și antrenori de top pentru oameni care vor rezultate reale — nu doar un card de acces.',
      ctaPrimary:   'Rezervă o sesiune gratuită',
      ctaSecondary: 'Explorează programele',
      trust:        'Prima sesiune gratuită · Fără card · Antrenori incluși',
      imgAlt:       'Sportivi care se antrenează în sala FORGE din Chișinău',
    },

    stats: {
      items: [
        { number: '1,200+',   label: 'Membri activi'             },
        { number: '15',       label: 'Antrenori certificați'      },
        { number: '7',        label: 'Programe de antrenament'    },
        { number: '1,500 m²', label: 'Suprafață de antrenament'  },
      ],
    },

    programs: {
      eyebrow: 'CE OFERIM',
      heading: 'Programe de antrenament pentru orice obiectiv',
      items: [
        { title: 'Forță & Condiționare',     desc: 'Construiește forță reală cu bare, stative și progresie structurată.' },
        { title: 'Antrenament Funcțional',   desc: 'Mișcă-te mai bine în viața de zi cu zi prin exerciții complete și practice.' },
        { title: 'Coaching Personal',        desc: 'Programare individualizată și corecție a tehnicii cu un antrenor dedicat.' },
        { title: 'Clase de Grup',            desc: 'Sesiuni energice care te mențin consistent și motivat.' },
        { title: 'Box & HIIT',               desc: 'Runde rapide și intense pentru arderea grăsimilor și condiție fizică serioasă.' },
        { title: 'Mobilitate & Recuperare',  desc: 'Stretching, recuperare și protejarea articulațiilor pe termen lung.' },
      ],
    },

    whyForge: {
      eyebrow: 'DE CE FORGE',
      heading: 'Mai mult decât un abonament la sală',
      body:    'Cele mai multe săli îți vând accesul și te lasă singur. FORGE îți oferă structură, coaching și o sală plină de oameni care se antrenează cu același scop ca tine.',
      cta:     'Rezervă o sesiune gratuită',
      reasons: [
        { title: 'Coaching inclus, nu extra',       desc: 'Fiecare abonament include timp real cu antrenorul, nu doar un card.' },
        { title: 'Programe pentru nivelul tău',     desc: 'De la prima sesiune până la pregătire de competiție, planul se adaptează la tine.' },
        { title: 'Echipament de nivel profesional', desc: 'Aparate premium, greutăți libere și mașini, întreținute și pregătite.' },
        { title: 'O comunitate care se prezintă',   desc: 'Un grup serios și suportiv care te ține responsabil.' },
      ],
    },

    trainers: {
      eyebrow:       'ECHIPA',
      heading:       'Cunoaște-ți antrenorii',
      subtext:       'Certificați, experimentați și dedicați progresului tău.',
      imgAltSuffix:  'antrenor la FORGE',
      items: [
        { name: 'Andrei Munteanu', specialty: 'Forță & Condiționare',       experience: '8 ani experiență'  },
        { name: 'Elena Rusu',      specialty: 'Funcțional & Mobilitate',    experience: '6 ani experiență'  },
        { name: 'Victor Cojocaru', specialty: 'Box & HIIT',                  experience: '10 ani experiență' },
        { name: 'Maria Lungu',     specialty: 'Clase de Grup & Nutriție',   experience: '5 ani experiență'  },
      ],
    },

    membership: {
      eyebrow:  'ABONAMENTE',
      heading:  'Alege planul tău',
      footnote: 'Nu știi ce plan să alegi? Începe cu o sesiune gratuită — fără card necesar.',
      unit:     'MDL / lună',
      badge:    'Cel mai popular',
      cta:      'Începe acum',
      plans: [
        {
          name: 'Starter', price: '690',
          features: [
            'Acces complet la sală, 7:00–23:00',
            'Toate clasele de grup incluse',
            'Acces la vestiar și duș',
            'Aplicație mobilă și urmărirea progresului',
          ],
        },
        {
          name: 'Performance', price: '1,190',
          features: [
            'Tot ce include Starter',
            '4 sesiuni de coaching personal / lună',
            'Program de antrenament personalizat',
            'Evaluare a progresului la fiecare 6 săptămâni',
          ],
        },
        {
          name: 'Elite', price: '1,890',
          features: [
            'Tot ce include Performance',
            'Coaching personal nelimitat',
            'Plan nutrițional personalizat',
            'Acces prioritar la zona de recuperare',
          ],
        },
      ],
    },

    results: {
      eyebrow:     'REZULTATE',
      heading:     'Progres pe care îl poți măsura',
      quoteText:   'Antrenorul meu îmi verifică indicatorii la fiecare șase săptămâni. Să văd evoluția pe hârtie e ceea ce mă face să revin.',
      quoteAuthor: '— Daniela Popescu, membră din 2024',
      proof: [
        { stat: '87%',           sentence: 'dintre membri continuă să se antreneze de 3+ ori pe săptămână după primele două luni.' },
        { stat: '12 săptămâni', sentence: 'durata medie pentru finalizarea unui prim program personalizat.' },
        { stat: '6 săptămâni',  sentence: 'frecvența cu care antrenorul tău îți remăsoară progresul, gratuit.' },
      ],
    },

    testimonials: {
      eyebrow: 'MĂRTURII',
      heading: 'Ce spun membrii noștri',
      items: [
        {
          text: '"M-am înscris la sesiunea gratuită așteptând un pitch agresiv. În schimb, am primit un program real și un antrenor care mi-a știut numele. Șase luni mai târziu, asta e parte din săptămâna mea."',
          name: 'Mihai T.', info: '29 — Forță & Condiționare',
        },
        {
          text: '"Am renunțat la două săli înainte de FORGE pentru că mă antrenam singur și pierdeam motivația. Clasele de aici mă mențin consistent — nu am ratat nicio săptămână."',
          name: 'Ana C.', info: '34 — Clase de Grup',
        },
        {
          text: '"Am venit cu dureri de spate și zero încredere. Antrenorul meu a construit totul în jurul asta. Mă antrenez corect din nou, pentru prima dată în ani de zile."',
          name: 'Sergiu D.', info: '41 — Coaching Personal',
        },
      ],
    },

    faq: {
      eyebrow: 'ÎNTREBĂRI FRECVENTE',
      heading: 'Întrebări cu răspuns',
      items: [
        {
          q: 'Ce se întâmplă la sesiunea gratuită?',
          a: 'Ai o sesiune completă pe terenul real de antrenament cu un antrenor. Acesta te va ghida prin echipament, va discuta obiectivele tale și va crea un plan simplu de start. Fără angajament, fără card necesar.',
        },
        {
          q: 'Sunt începător complet — e în regulă?',
          a: 'Absolut. Cei mai mulți dintre membrii noștri au început cu puțină sau nicio experiență. Fiecare program se adaptează la nivelul tău, iar antrenorul se asigură că te antrenezi în siguranță de la prima zi.',
        },
        {
          q: 'Trebuie să rezerv clasele în avans?',
          a: 'Clasele de grup pot fi rezervate prin aplicația FORGE pentru a garanta un loc. Accesul liber la sală este disponibil oricând în timpul programului — fără rezervare necesară.',
        },
        {
          q: 'Pot congela abonamentul?',
          a: 'Da. Orice plan poate fi suspendat până la 8 săptămâni pe an — pentru călătorii, accidentări sau perioade aglomerate — fără a pierde tariful.',
        },
        {
          q: 'Unde vă aflați exact?',
          a: 'FORGE se află pe str. Ștefan cel Mare 132, în centrul Chișinăului, cu acces facil cu mașina și transportul public.',
        },
        {
          q: 'Ce facilități sunt disponibile?',
          a: 'Dușuri, vestiare cu lacăt, cabine de schimb și o zonă dedicată recuperării. Parcare disponibilă direct lângă clădire.',
        },
      ],
    },

    finalCta: {
      headline: 'Prima ta sesiune este gratuită.',
      subline:  'Cel mai greu pas e să vii. Noi ne ocupăm de restul.',
      cta:      'Rezervă o sesiune gratuită',
      footnote: 'Fără card necesar · Coaching inclus gratuit',
    },

    contact: {
      eyebrow:          'VIZITEAZĂ-NE',
      heading:          'Găsește-ne în Chișinău',
      formHeading:      'Solicită sesiunea gratuită',
      namePlaceholder:  'Numele tău',
      nameLabel:        'Numele tău',
      phonePlaceholder: 'Numărul tău de telefon',
      phoneLabel:       'Numărul tău de telefon',
      programDefault:   'Selectează un program',
      programLabel:     'Selectează un program de antrenament',
      submit:           'Rezervă sesiunea gratuită',
      success:          'Mulțumim! Te vom contacta în cel mult o zi lucrătoare pentru a stabili sesiunea.',
      errorName:        'Te rugăm să introduci numele.',
      errorPhone:       'Te rugăm să introduci numărul de telefon.',
      hours:            'Lun–Vin 7:00–23:00 · Sâm–Dum 9:00–21:00',
      mapTitle:         'Locația FORGE',
      programs: [
        'Forță & Condiționare',
        'Antrenament Funcțional',
        'Coaching Personal',
        'Clase de Grup',
        'Box & HIIT',
        'Mobilitate & Recuperare',
        'Nu știu încă',
      ],
    },

    footer: {
      tagline:        'Antrenează-te cu intenție.',
      desc:           'Sală de forță și performanță premium în Chișinău.',
      exploreHeading: 'Explorează',
      visitHeading:   'Vizitează',
      copyright:      '© 2026 FORGE. Toate drepturile rezervate.',
      explore: [
        { label: 'Programe',    href: '#programs'   },
        { label: 'Antrenori',   href: '#trainers'   },
        { label: 'Abonamente',  href: '#membership' },
        { label: 'Întrebări',   href: '#faq'        },
        { label: 'Contact',     href: '#contact'    },
      ],
    },
  },

  // ─── РУССКИЙ ───────────────────────────────────────────────────────────────
  ru: {
    nav: {
      programs:  'Программы',
      trainers:  'Тренеры',
      membership:'Абонементы',
      faq:       'Вопросы',
      contact:   'Контакты',
      cta:       'Пробное занятие',
      openMenu:  'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      hours:     'Пн–Пт 7:00–23:00 · Сб–Вс 9:00–21:00',
    },

    hero: {
      eyebrow:      'ПРЕМИУМ СИЛА И РЕЗУЛЬТАТЫ — КИШИНЁВ',
      headline:     'ТРЕНИРУЙСЯ С УМОМ',
      subtext:      'Сила, физическая форма и профессиональный коучинг для тех, кто хочет настоящих результатов — а не просто карточку в кармане.',
      ctaPrimary:   'Записаться на пробное занятие',
      ctaSecondary: 'Смотреть программы',
      trust:        'Первое занятие бесплатно · Карта не нужна · Тренеры включены',
      imgAlt:       'Спортсмены тренируются в зале FORGE в Кишинёве',
    },

    stats: {
      items: [
        { number: '1,200+',   label: 'Активных участников'        },
        { number: '15',       label: 'Сертифицированных тренеров' },
        { number: '7',        label: 'Программ тренировок'        },
        { number: '1,500 m²', label: 'Тренировочная площадь'      },
      ],
    },

    programs: {
      eyebrow: 'ЧТО МЫ ПРЕДЛАГАЕМ',
      heading: 'Программы тренировок для любой цели',
      items: [
        { title: 'Силовые тренировки',        desc: 'Развивай силу со штангами, стойками и структурированным прогрессом.' },
        { title: 'Функциональный тренинг',     desc: 'Двигайся лучше в повседневной жизни с помощью комплексных практических тренировок.' },
        { title: 'Персональный коучинг',       desc: 'Индивидуальные программы и коррекция техники с личным тренером.' },
        { title: 'Групповые занятия',          desc: 'Энергичные тренировки, которые поддерживают мотивацию и регулярность.' },
        { title: 'Бокс & HIIT',               desc: 'Быстрые интенсивные раунды для сжигания жира и серьёзной физической подготовки.' },
        { title: 'Мобильность & Восстановление', desc: 'Растяжка, восстановление и защита суставов на долгосрочную перспективу.' },
      ],
    },

    whyForge: {
      eyebrow: 'ПОЧЕМУ FORGE',
      heading: 'Больше, чем просто абонемент',
      body:    'Большинство залов продают доступ и оставляют вас в одиночестве. FORGE даёт вам структуру, коучинг и зал, полный людей, которые тренируются с той же целью.',
      cta:     'Записаться на пробное занятие',
      reasons: [
        { title: 'Коучинг включён, без доплат',        desc: 'Каждый абонемент включает реальное время с тренером, а не просто ключ-карту.' },
        { title: 'Программы под ваш уровень',           desc: 'От первого занятия до подготовки к соревнованиям — план подходит именно вам.' },
        { title: 'Оборудование профессионального класса', desc: 'Стойки, свободные веса и тренажёры премиум-класса, в идеальном состоянии.' },
        { title: 'Сообщество, которое приходит',        desc: 'Серьёзное, поддерживающее окружение, которое держит вас в тонусе.' },
      ],
    },

    trainers: {
      eyebrow:       'КОМАНДА',
      heading:       'Познакомьтесь с тренерами',
      subtext:       'Сертифицированные, опытные и нацеленные на ваш прогресс.',
      imgAltSuffix:  'тренер в FORGE',
      items: [
        { name: 'Andrei Munteanu', specialty: 'Силовые тренировки',                  experience: '8 лет опыта'  },
        { name: 'Elena Rusu',      specialty: 'Функциональный тренинг & Мобильность', experience: '6 лет опыта'  },
        { name: 'Victor Cojocaru', specialty: 'Бокс & HIIT',                          experience: '10 лет опыта' },
        { name: 'Maria Lungu',     specialty: 'Групповые занятия & Питание',           experience: '5 лет опыта'  },
      ],
    },

    membership: {
      eyebrow:  'АБОНЕМЕНТЫ',
      heading:  'Выберите свой план',
      footnote: 'Не знаете, какой план выбрать? Начните с бесплатного занятия — карта не нужна.',
      unit:     'MDL / мес',
      badge:    'Самый популярный',
      cta:      'Начать',
      plans: [
        {
          name: 'Starter', price: '690',
          features: [
            'Полный доступ в зал, 7:00–23:00',
            'Все групповые занятия включены',
            'Доступ к раздевалке и душу',
            'Мобильное приложение и отслеживание прогресса',
          ],
        },
        {
          name: 'Performance', price: '1,190',
          features: [
            'Всё из Starter',
            '4 персональных тренировки в месяц',
            'Персонализированная программа тренировок',
            'Оценка прогресса каждые 6 недель',
          ],
        },
        {
          name: 'Elite', price: '1,890',
          features: [
            'Всё из Performance',
            'Неограниченный персональный коучинг',
            'Персональный план питания',
            'Приоритетный доступ в зону восстановления',
          ],
        },
      ],
    },

    results: {
      eyebrow:     'РЕЗУЛЬТАТЫ',
      heading:     'Прогресс, который можно измерить',
      quoteText:   'Мой тренер проверяет мои показатели каждые шесть недель. Видеть прогресс на бумаге — это то, что заставляет меня возвращаться.',
      quoteAuthor: '— Daniela Popescu, участница с 2024 года',
      proof: [
        { stat: '87%',       sentence: 'участников продолжают тренироваться 3+ раза в неделю после первых двух месяцев.' },
        { stat: '12 недель', sentence: 'средний срок для завершения первой персональной программы.' },
        { stat: '6 недель',  sentence: 'с такой периодичностью тренер бесплатно измеряет ваш прогресс.' },
      ],
    },

    testimonials: {
      eyebrow: 'ОТЗЫВЫ',
      heading: 'Что говорят наши участники',
      items: [
        {
          text: '"Я записался на пробное занятие, ожидая агрессивных продаж. Вместо этого получил реальную программу и тренера, который знал моё имя. Шесть месяцев спустя это просто часть моей недели."',
          name: 'Mihai T.', info: '29 — Силовые тренировки',
        },
        {
          text: '"Я бросал два зала до FORGE, потому что тренировался в одиночку и терял мотивацию. Здешние занятия действительно держат меня в тонусе — я не пропустил ни одной недели."',
          name: 'Ana C.', info: '34 — Групповые занятия',
        },
        {
          text: '"Я пришёл с болями в спине и нулевой уверенностью. Мой тренер построил всё с учётом этого. Я снова тренируюсь правильно — впервые за несколько лет."',
          name: 'Sergiu D.', info: '41 — Персональный коучинг',
        },
      ],
    },

    faq: {
      eyebrow: 'ЧАСТЫЕ ВОПРОСЫ',
      heading: 'Ответы на ваши вопросы',
      items: [
        {
          q: 'Что происходит на пробном занятии?',
          a: 'Вы получаете полноценное занятие на тренировочном полу с тренером. Он проведёт вас по оборудованию, обсудит ваши цели и составит простой стартовый план. Никаких обязательств, карта не нужна.',
        },
        {
          q: 'Я полный новичок — это нормально?',
          a: 'Абсолютно. Большинство наших участников начинали без опыта или с минимальным. Каждая программа адаптируется к вашему уровню, а тренер следит за безопасностью с первого дня.',
        },
        {
          q: 'Нужно ли заранее записываться на занятия?',
          a: 'Групповые занятия можно зарезервировать через приложение FORGE, чтобы гарантировать место. Свободный доступ в зал доступен в любое время в рабочие часы — без предварительной записи.',
        },
        {
          q: 'Можно ли заморозить абонемент?',
          a: 'Да. Любой план можно приостановить до 8 недель в год — для поездок, травмы или напряжённого периода — без потери тарифа.',
        },
        {
          q: 'Где именно вы находитесь?',
          a: 'FORGE расположен по адресу str. Ștefan cel Mare 132, в центре Кишинёва, с удобным доступом на машине и общественным транспортом.',
        },
        {
          q: 'Какие удобства доступны?',
          a: 'Душевые, надёжные шкафчики, раздевалки и отдельная зона восстановления. Парковка доступна прямо рядом со зданием.',
        },
      ],
    },

    finalCta: {
      headline: 'Первое занятие — бесплатно.',
      subline:  'Самое сложное — прийти. Остальное — наша забота.',
      cta:      'Записаться на пробное занятие',
      footnote: 'Карта не нужна · Тренинг включён бесплатно',
    },

    contact: {
      eyebrow:          'ПОСЕТИТЕ НАС',
      heading:          'Мы в Кишинёве',
      formHeading:      'Запишитесь на бесплатное занятие',
      namePlaceholder:  'Ваше имя',
      nameLabel:        'Ваше имя',
      phonePlaceholder: 'Ваш номер телефона',
      phoneLabel:       'Ваш номер телефона',
      programDefault:   'Выберите программу',
      programLabel:     'Выберите программу тренировок',
      submit:           'Записаться бесплатно',
      success:          'Спасибо! Мы позвоним вам в течение одного рабочего дня, чтобы назначить занятие.',
      errorName:        'Пожалуйста, введите ваше имя.',
      errorPhone:       'Пожалуйста, введите ваш номер телефона.',
      hours:            'Пн–Пт 7:00–23:00 · Сб–Вс 9:00–21:00',
      mapTitle:         'Расположение FORGE',
      programs: [
        'Силовые тренировки',
        'Функциональный тренинг',
        'Персональный коучинг',
        'Групповые занятия',
        'Бокс & HIIT',
        'Мобильность & Восстановление',
        'Пока не знаю',
      ],
    },

    footer: {
      tagline:        'Тренируйся с умом.',
      desc:           'Премиум зал силовых тренировок в Кишинёве.',
      exploreHeading: 'Навигация',
      visitHeading:   'Визит',
      copyright:      '© 2026 FORGE. Все права защищены.',
      explore: [
        { label: 'Программы',  href: '#programs'   },
        { label: 'Тренеры',    href: '#trainers'   },
        { label: 'Абонементы', href: '#membership' },
        { label: 'Вопросы',    href: '#faq'        },
        { label: 'Контакты',   href: '#contact'    },
      ],
    },
  },
}
