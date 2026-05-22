# FORGE — Premium Gym Landing Page

A production-quality, high-conversion landing page for a fictional premium strength & performance gym in Chișinău, built as a portfolio case study.

**Live demo:** `<URL to be added after deploy>`

---

## About

FORGE is a fictional gym brand used to demonstrate a complete commercial landing page from design to code. The business goal is lead generation: every section funnels visitors toward a free-trial booking form. The project showcases responsive layout, multilingual support, scroll animations, and a dark premium aesthetic — without any UI framework beyond Tailwind.

---

## Key features

- **Responsive, mobile-first** — fluid across all viewports; sticky mobile CTA bar on small screens
- **Dark premium design** — custom Tailwind tokens (bg, surface, text, muted, accent lime `#C8FF00`)
- **13 sections** — Header, Hero, Stats, Programs, Why FORGE, Trainers, Membership, Results, Testimonials, FAQ, Final CTA, Contact, Footer
- **3-language support** — Romanian (default), Russian, English; language switcher in nav; preference persisted in `localStorage`
- **Interactive FAQ** — smooth CSS grid accordion, no JS animation library
- **Contact form** — client-side validation, translated error messages, select-a-program dropdown
- **Scroll-reveal animations** — IntersectionObserver, fires once, respects `prefers-reduced-motion`
- **Accessible** — keyboard focus outlines, `aria-label` on inputs, `aria-expanded` on accordion

---

## Tech stack

| Tool | Purpose |
|---|---|
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [React 18](https://react.dev/) | UI component model |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [lucide-react](https://lucide.dev/) | Icon set |
| Custom i18n | Context + `t()` helper — no third-party library |

---

## Running locally

```bash
npm install
npm run dev
```

Other commands:

```bash
npm run build    # production build → dist/
npm run preview  # serve the built dist/ locally
```

---

## Project structure

```
forge-fitness/
├── public/
│   ├── favicon.svg
│   ├── hero.jpg          # hero background photo
│   └── trainers/         # trainer portrait photos
├── src/
│   ├── components/       # one file per section (PascalCase)
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Stats.jsx
│   │   ├── Programs.jsx
│   │   ├── WhyForge.jsx
│   │   ├── Trainers.jsx
│   │   ├── Membership.jsx
│   │   ├── Results.jsx
│   │   ├── Testimonials.jsx
│   │   ├── FAQ.jsx
│   │   ├── FinalCTA.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── MobileCTABar.jsx
│   │   └── Reveal.jsx    # scroll-reveal wrapper
│   ├── i18n/
│   │   ├── translations.js    # full EN / RO / RU string table
│   │   └── LanguageContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
└── vite.config.js
```
