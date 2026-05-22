# FORGE — Fitness Landing Page

## Project
Commercial landing page for FORGE, a fictional premium gym in
Chișinău. Goal: portfolio case study + sellable service example.
Business goal of the page: generate free-trial / membership leads.

## Stack
- Vite + React (JavaScript, not TypeScript)
- Tailwind CSS
- No extra UI libraries unless explicitly approved
- **lucide-react** — approved for icons

## Commands
- Dev server: `npm run dev`
- Build: `npm run build`
- Preview build: `npm run preview`

## Code conventions
- One component per file in `src/components/`, PascalCase filenames
- Functional components only, no class components
- Tailwind utility classes only — no separate CSS files except index.css
- Each section component has an `id` matching its name for anchor nav
- Keep components readable: small, clear, commented where non-obvious
- Do not import brand/logo icons from lucide-react — they were removed. Use inline SVG for social icons.
- Use the Reveal component for scroll-in animations.

## Design tokens (already in tailwind.config.js)
- bg #0E0E0C · surface #1A1A17 · text #F4F4F0 · muted #9A9A92
- accent #C8FF00 (use sparingly: CTAs, numbers, highlights)
- Fonts: Archivo (headings), Inter (body)
- Mobile-first. Premium, modern, high-contrast. Not a generic template.

## Working with me
- I'm a beginner: HTML/CSS, basic JS, React beginner.
- Explain key decisions and any non-obvious command briefly.
- Build ONE section at a time, then stop for my review.
- Always check the mobile layout after each section.

## Do NOT
- Do not invent fake before/after transformation photos.
- Do not add libraries, routing, or backend without asking.
- Do not refactor unrelated files when fixing one thing.
