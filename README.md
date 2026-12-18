# Oscar Coral — Product Designer Portfolio

A dark, cinematic portfolio showcasing UX case studies, built to land a full-time Product Designer role. Designed for recruiters, hiring managers, and creative directors, with a single primary call to action: email Oscar. Built with Google AI Studio, pushed to GitHub, and deployed on Vercel.

---

## Tech Stack

| Layer | Technology | Version / Notes |
| --- | --- | --- |
| UI Library | React | `^19.0.1` (`react`, `react-dom`) |
| Language | TypeScript | `^7.0.2` |
| Build Tool | Vite | `^8.3.0` (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS | `^4.3.3` (`@tailwindcss/vite`, `@import "tailwindcss";`) |
| Animation | Framer Motion | `^15.0.3` |
| Routing | React Router | `^7.18.8` (`react-router-dom`) |
| Icons | Lucide React | `^0.546.0` |
| Fonts | Google Fonts | `JetBrains Mono`, `Inter Tight`, `Playwrite US Trad` |
| Contact Form (planned) | Formspree | Configured via `VITE_FORMSPREE_ENDPOINT` |

---

## Getting Started

Requires **Node.js 20+** (recommended LTS) and `npm`.

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview

# Clean build output
npm run clean
```

---

## Site Map

### Routes

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `src/pages/HomePage.tsx` | Long-scrolling homepage |
| `/work/:slug` | `src/pages/CaseStudyPage.tsx` | Shared case study detail template (placeholder) |
| `/contact` | `src/pages/ContactPage.tsx` | Contact page with planned Formspree form (placeholder) |

### Homepage Sections

| # | Section | Anchor ID | Component | Status |
| --- | --- | --- | --- | --- |
| 01 | Hero (3D carousel + HUD) | — | `src/components/HeroSection.tsx` | ✅ Built |
| 02 | Previously worked with (logo grid + stats) | — | `src/components/CompaniesSection.tsx` | ✅ Built |
| 03 | Selected work | `#work` | `src/components/SelectedWorkSection.tsx` | ✅ Built |
| 04 | How I work (process) | `#process` | `src/components/ProcessSection.tsx` | ✅ Built |
| 05 | About | `#about` | — | ⏳ Planned |
| 06 | Testimonials | `#testimonials` | — | ⏳ Planned |
| 07 | Additional projects | `#projects` | — | ⏳ Planned |
| 08 | Contact call-to-action | — | — | ⏳ Planned |
| 09 | Footer | — | — | ⏳ Planned |

Header and planned footer navigation links: `WORK · ABOUT · TESTIMONIALS · CONTACT · LINKEDIN ↗ · RESUME ↓`.

### Project Structure

```text
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vercel.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── assets/images/
    │   ├── case_study_lumen_1797634628027.jpg
    │   ├── case_study_atlas_1797634629285.jpg
    │   ├── case_study_verde_1797634627788.jpg
    │   ├── thumb_lumen_alt_1797635577082.jpg
    │   ├── thumb_atlas_alt_1797635579067.jpg
    │   └── thumb_verde_alt_1797635578116.jpg
    ├── components/
    │   ├── AberrationImage.tsx
    │   ├── CompaniesSection.tsx
    │   ├── Container.tsx
    │   ├── CustomCursor.tsx
    │   ├── HeroSection.tsx
    │   ├── HudHeader.tsx
    │   ├── ParticleField.tsx
    │   ├── ProcessIllustrations.tsx
    │   ├── ProcessSection.tsx
    │   ├── SectionHeader.tsx
    │   ├── SelectedWorkSection.tsx
    │   ├── TitleMarquee.tsx
    │   └── ViewfinderFrame.tsx
    ├── data/
    │   ├── caseStudies.ts
    │   ├── companies.ts
    │   ├── process.ts
    │   └── siteConfig.ts
    └── pages/
        ├── CaseStudyPage.tsx
        ├── ContactPage.tsx
        └── HomePage.tsx
```

---

## Editing Content

All editable copy, projects, links, and metrics live in `src/data/` so you can update the portfolio without editing React components.

| File | What it controls |
| --- | --- |
| `src/data/caseStudies.ts` | Featured projects (`slug`, `title`, `category`, `roles`, `year`, `summary`, `image`, `alt`, `timeline`, `platform`, `team`, `outcomeValue`, `outcomeLabel`, `thumbnail`) |
| `src/data/companies.ts` | Previously worked with logo grid (`name`, `years`, optional `logo`, optional `url`, `wordmarkStyle`) and career stats (`value`, `padLength`, `suffix`, `label`) |
| `src/data/process.ts` | Four-step process list (`id`, `index`, `name`, `duration`, `description`, `deliverables`, `tools`) |
| `src/data/siteConfig.ts` | Name, role, availability labels, live clock `timezone`, copyright `year`, `email`, `linkedinUrl`, `resumeUrl`, handwritten greeting, and nav links |

### How-tos

- **Add a case study:** Append a new object to `CASE_STUDIES` in `src/data/caseStudies.ts`. It automatically appears in the hero 3D carousel, updates the zero-padded hero counter (`001 / 004`), updates the Selected Work header count (`04 CASE STUDIES`), renders a new row in the Selected Work list, and resolves at `/work/<slug>`.
- **Replace a placeholder wordmark with a real SVG logo:** Place the SVG file in `public/logos/` (e.g., `public/logos/northwind.svg`) and add `logo: '/logos/northwind.svg'` to that company entry in `src/data/companies.ts`. You can also add `url: 'https://...'` to turn the cell into an external link.
- **Replace case study images:** The project currently uses local monochrome photography assets in `src/assets/images/` (copied into `dist/src/assets` during `vite build` via `vite.config.ts`). Replace the `image` and `thumbnail` paths in `src/data/caseStudies.ts` with your own `16:10` assets in `src/assets/images/` or `public/images/` (all images are rendered grayscale via CSS).
- **Add the resume PDF:** Save your resume at `public/resume.pdf`. The `RESUME ↓` links in `src/components/HudHeader.tsx` already point to `/resume.pdf` via `SITE_CONFIG.resumeUrl`.

### Before Launch Checklist

- Update `linkedinUrl` in `src/data/siteConfig.ts` (currently placeholder `https://www.linkedin.com/in/oscarcoral`).
- Update `email` in `src/data/siteConfig.ts` (currently placeholder `hello@oscarcoral.com`).
- Confirm `timezone` in `src/data/siteConfig.ts` (default `America/Los_Angeles`).
- Place your final resume file at `public/resume.pdf`.
- Swap placeholder company names, wordmarks, and case study copy/metrics for final approved details.

---

## Design System

### Layout

- Global centered column via `src/components/Container.tsx`: inner content max-width `1100px` (`max-w-[1164px]` with `32px` desktop/tablet side padding, `20px` mobile side padding).
- 12-column responsive grid; every section header, hairline divider, and hero HUD corner aligns to the same column.
- Full-bleed background layers (not constrained to `1100px`): the hero particle canvas (`src/components/ParticleField.tsx`), the giant repeating marquee title (`src/components/TitleMarquee.tsx`), and section background fills.

### Color Tokens (`src/index.css`)

Dark mode only — no light mode toggle.

| Token | Hex | Usage |
| --- | --- | --- |
| `--bg` | `#0A0A0A` | Page background |
| `--surface` | `#141414` | Cards, panels, subtle frames |
| `--border` | `#2A2A2A` | Hairline dividers, crop marks, outlines |
| `--text` | `#EDEDED` | Primary text and active inverted box fill |
| `--text-2` | `#8A8A8A` | Labels, metadata, secondary copy |
| `--text-3` | `#555555` | Faded/muted labels and inactive states |
| `--accent` | `#FF5A1F` | Used sparingly: availability status dot, Email CTA, `:focus-visible` outlines, text selection |

### Typography (Google Fonts in `index.html`)

| Font | CSS Variable | Usage |
| --- | --- | --- |
| `JetBrains Mono` | `--font-mono` | Uppercase HUD labels, navigation, metadata, counters (`11–12px`, `0.04em` tracking, tabular numerals) |
| `Inter Tight` | `--font-sans` | Giant display titles, section headings, stats, body copy |
| `Playwrite US Trad` | `--font-script` | Tiny handwritten accent note (at most once per section) |

### Visual Language

- **HUD mono labels:** Edge-aligned coordinates, counters, timestamps, and metadata (`hud-mono` utility).
- **Viewfinder crop marks:** 1px L-shaped corner brackets via `src/components/ViewfinderFrame.tsx`.
- **Inverted highlight:** Active and hovered controls swap to solid `--text` background with `--bg` text (`hud-invert` utility).
- **Chromatic aberration:** Subtle red/cyan RGB fringe offsets via `src/components/AberrationImage.tsx`, briefly intensifying on carousel transitions and fast hover preview motion.
- **CSS barcode strips:** Pure CSS `repeating-linear-gradient` patterns (no raster images) in `src/index.css` (`barcode-strip` in `@layer components`).
- **Reusable section header:** `src/components/SectionHeader.tsx` displays `[index] LABEL` on the left, meta text on the right, and a 1px `--border` divider that draws left-to-right on scroll.

### Motion

- Primary easing curve: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Big transitions run `0.6–1.2s`; hover and micro-interactions settle in `0.2–0.3s`.
- Full `prefers-reduced-motion` support (`<MotionConfig reducedMotion="user">` in `src/App.tsx` plus media queries and hook checks): disables particle drift, marquee scrolling, 3D carousel rotation, scan lines, stroke-dashoffset line drawing, number scrambling, and cursor-tracking preview lag.

---

## Contact Form (Planned)

The `/contact` page will use [Formspree](https://formspree.io/) so submissions work without a custom backend or paid API key.

1. Create a free Formspree account and add a new form to receive your endpoint URL.
2. Add the endpoint to a local `.env` file (ignored by git via `.env*` in `.gitignore`):

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

3. In Vercel, open **Project → Settings → Environment Variables**, add `VITE_FORMSPREE_ENDPOINT` with your form URL, and redeploy.

`.env.example` already includes the template variable for reference.

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Confirm the auto-detected **Vite** settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add environment variables (`VITE_FORMSPREE_ENDPOINT`) under **Environment Variables**.
5. Click **Deploy** to publish to a free `*.vercel.app` URL.

Client-side routing is handled by `vercel.json` at the project root so refreshing `/work/lumen` or `/contact` does not return a 404:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

---

## Accessibility

- Semantic HTML landmarks (`<header>`, `<main>`, `<section>`, `<nav>`, `<article>`).
- Full keyboard navigation, including `ArrowUp` / `ArrowDown` (and `ArrowLeft` / `ArrowRight` on mobile) inside the hero carousel and `Escape` to close the mobile menu overlay.
- Visible `:focus-visible` outlines using `--accent` (`#FF5A1F`).
- Descriptive `alt` text on all case study imagery and `aria-live` updates on dynamic counters.
- Respects `prefers-reduced-motion` across CSS animations, canvas particles, Framer Motion transitions, and SVG drawings.

---

## Credits

- Design and content: Oscar Coral, Product Designer.
- Imagery: Local monochrome editorial assets currently stored in `src/assets/images/` (generated for preview; intended to be replaced with final project photography before launch).
