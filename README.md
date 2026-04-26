# Olive App — Frontend Clone

A pixel-accurate frontend clone of [oliveapp.com](https://www.oliveapp.com/), built with React, Vite, and Tailwind CSS. This project recreates the full homepage of the Olive food scanner app — a nutrition tool trusted by over 200,000 families.

> Built for learning and portfolio purposes. All content, branding, and design belong to Olive Inc.

---

## Preview

The app covers every section of the original homepage — from the sticky navbar all the way down to the footer — with responsive layouts, CSS animations, and interactive components.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI library |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | 4 | Utility-first styling |
| @tailwindcss/vite | 4 | Vite plugin for Tailwind v4 |
| Google Fonts | — | Inter typeface |

---

## Getting Started

Clone the repo and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and go to `http://localhost:5173/`

To build for production:

```bash
npm run build
```

---

## Project Structure

```
olive-clone/
│
├── public/
│   └── favicon.svg
│
├── src/
│   │
│   ├── assets/
│   │   ├── avocado_scan.png        # AI-generated avocado with barcode scanner
│   │   ├── avocado_family.png      # AI-generated watercolor avocado family
│   │   └── product_collage.png     # AI-generated grocery product collage
│   │
│   ├── components/
│   │   ├── Navbar.jsx              # Sticky top nav with hamburger menu on mobile
│   │   ├── Hero.jsx                # Main hero section with phone mockup UI
│   │   ├── StatsBar.jsx            # Trust bar — 200k+ families, 1M+ products, etc.
│   │   ├── Features.jsx            # "How Olive Works" — 3 feature cards
│   │   ├── FeatureCard.jsx         # Reusable card component used inside Features
│   │   ├── Marquee.jsx             # Animated dual-row scrolling meal name strip
│   │   ├── InfoSection.jsx         # 3 split-layout info blocks with visuals
│   │   ├── Testimonials.jsx        # Customer reviews grid with star ratings
│   │   ├── Comparison.jsx          # Olive vs Yuka vs Open Food Facts table
│   │   ├── Pricing.jsx             # Monthly / Yearly pricing cards
│   │   ├── FAQ.jsx                 # Accordion FAQ for parents
│   │   ├── FinalCTA.jsx            # Dark green closing CTA with stat bubbles
│   │   └── Footer.jsx              # Footer with columns, social icons, newsletter
│   │
│   ├── App.jsx                     # Root component — assembles all sections
│   ├── main.jsx                    # React DOM entry point
│   └── index.css                   # Global styles + Tailwind import + animations
│
├── index.html                      # HTML shell with Google Fonts link
├── vite.config.js                  # Vite config with React + Tailwind plugins
├── package.json
└── .gitignore
```

---

## Sections Implemented

1. **Navbar** — Sticky, transparent blur background, mobile hamburger menu that slides open
2. **Hero** — Full-screen headline, social proof badge with avatar stack, detailed phone mockup showing the Olive app UI (product card, "Oliver Says" section, score ring, breakdown tags), floating food cards on the sides
3. **Stats Bar** — Five key trust metrics displayed in a dark green strip
4. **Features (How It Works)** — Three light gray cards, each with a unique visual: a barcode scanner with avocado illustration, a horizontal product scroll with "Safe to consume" pill, and alternating meal name recommendation pills
5. **Marquee** — Two rows of meal name tags scrolling in opposite directions, pausing on hover
6. **Info Sections** — Three full-width split blocks:
   - *Achieve Nutritional Clarity* — Dark green background, overlapping product emoji cards, Straus Ice Cream score card, Positives/Negatives breakdown
   - *Proactive Ingredient Filtering* — Pink background with ~14 floating ingredient pill tags (good ones with ✓, bad ones with ✗)
   - *Real Health Outcomes* — Watercolor avocado family illustration
7. **Testimonials** — Three review cards on a dark green background with 5-star ratings and avatar initials
8. **Comparison Table** — Feature-by-feature table comparing Olive, Yuka, and Open Food Facts
9. **Pricing** — Monthly ($9/mo) and Yearly ($4/mo) cards, plus "100% Independent. Always." callout
10. **FAQ** — Six accordion questions with smooth expand/collapse
11. **Final CTA** — Dark green section with checklist, Download for iOS button, and animated stat bubbles
12. **Footer** — Four-column grid with brand blurb, social icons (Instagram, TikTok, X), tool links, about links, and newsletter email input

---

## Design Notes

- **Color palette** — Primary dark green `#253612`, secondary `#386641`, background off-white `#eef0eb`
- **Typography** — Inter (Google Fonts), weights 400 / 500 / 600 / 700 / 800
- **Animations** — CSS keyframe marquee (two directions), hover lift on buttons, backdrop blur on navbar
- **Responsive** — Mobile-first using Tailwind breakpoints (`sm`, `md`, `lg`). The hamburger menu appears on mobile, the hero phone mockup stacks vertically, and all grid layouts collapse to single columns on small screens
- **Images** — Custom AI-generated illustrations created specifically for this project to avoid using copyrighted assets

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server at localhost:5173 |
| `npm run build` | Build optimised production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Folder Conventions

- One component per file, named with PascalCase
- All components are functional, using React hooks only
- Styling is done exclusively with Tailwind utility classes — no inline styles, no separate CSS modules per component
- Global animations and base styles live in `index.css`

---

## Disclaimer

This project is a UI clone made for educational and portfolio purposes only. It is not affiliated with, endorsed by, or connected to Olive Inc. in any way. All trademarks, product names, and content belong to their respective owners.
