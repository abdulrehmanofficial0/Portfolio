# Abdul Rehman — AI Developer Portfolio

A premium, animated, one-page developer portfolio built with React 19, Vite, Tailwind CSS and
Framer Motion. Dark/light mode, glassmorphism, a signature animated neural-network hero, and every
section from hero to contact form.

## Tech Stack

- **React 19 + Vite** — fast dev server and optimized production build
- **Tailwind CSS 3** — utility-first styling with a custom design-token theme
- **Framer Motion** — scroll reveals, hover states, page transitions
- **React Icons** — icon set (Font Awesome)
- **Typed.js** — typing animation in the hero
- **React CountUp** + **react-intersection-observer** — animated statistics
- **@emailjs/browser** — contact form email delivery (no backend required)

## Folder Structure

```
src/
  assets/          Images and icons
  components/      All reusable UI components (Navbar, Hero, About, Skills, ...)
  constants/       Static reference data (nav links, social links)
  context/         ThemeContext (dark/light mode, persisted to localStorage)
  data/            Content data (skills, projects, education, experience, ...)
  hooks/           useScrollProgress, useMousePosition
  pages/           Reserved for future multi-page routing (react-router-dom is installed)
  styles/          Reserved for additional global styles
  utils/           Reserved for shared helper functions
public/
  resume/          Abdul-Rehman-Resume.pdf (placeholder — replace with your real resume)
  certificates/    Certificate PDFs (placeholders — replace with your real certificates)
  favicon.svg, manifest.json, robots.txt, sitemap.xml
```

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`) in your browser.

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Customizing Your Content

Almost everything is data-driven, so you can update the site without touching component code:

| What to change              | File                                |
|------------------------------|--------------------------------------|
| Skills & proficiency         | `src/data/skills.js`                |
| Projects                     | `src/data/projects.js`              |
| Education                    | `src/data/education.js`             |
| Experience                   | `src/data/experience.js`             |
| Certificates                 | `src/data/certificates.js`          |
| Achievements                 | `src/data/achievements.js`          |
| Testimonials                 | `src/data/testimonials.js`          |
| Stats & Services             | `src/data/stats.js`                 |
| Navigation links             | `src/constants/navLinks.js`         |
| Social links                 | `src/constants/socials.js`          |

Replace the placeholder files in `public/resume/` and `public/certificates/` with your real PDFs
(keep the same file names, or update the paths in the corresponding data files).

### Contact form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com/) so it works without a backend server.

1. Create a free EmailJS account and set up an Email Service + Email Template.
2. Open `src/components/Contact.jsx` and replace:
   ```js
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'
   ```
   with the values from your EmailJS dashboard.

Until you do this, the form simulates a successful send in the UI so you can preview the flow.

### Theme colors

The full color/typography system lives in `tailwind.config.js` (colors, fonts, shadows,
animation keyframes) and `src/index.css` (glass surfaces, gradients, custom cursor, scrollbar).

## Features Checklist

- Sticky, blurring navbar with active-section highlighting and mobile menu
- Fullscreen hero with typing animation and animated neural-network canvas background
- About section with animated counters
- Skills section with categorized, animated progress bars
- Services grid
- Projects gallery with category filter, live search, and a detail modal
- Education & Experience animated timelines
- Certificates gallery with preview modal and download
- Achievements grid
- Auto-advancing testimonials slider
- Resume preview/download section
- Validated contact form with EmailJS integration and toast notifications
- Footer with quick links and socials
- Dark/light theme toggle, persisted across visits
- Scroll progress bar, back-to-top button, custom cursor, page loader
- SEO: meta tags, Open Graph, Twitter Cards, JSON-LD, `robots.txt`, `sitemap.xml`, canonical URL
- Accessibility: keyboard-visible focus states, ARIA labels, `prefers-reduced-motion` support

## Deployment

### Vercel

1. Push this project to a GitHub repository.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`
   (Vercel usually detects these automatically). A `vercel.json` with SPA rewrites is included.
4. Deploy.

### Netlify

1. Push this project to a GitHub repository.
2. Create a new site at [app.netlify.com](https://app.netlify.com) from your Git repo.
3. Build command: `npm run build`. Publish directory: `dist`.
   (Already configured in `netlify.toml`.)
4. Deploy.

### GitHub Pages

1. Set the `base` path for your repo name and build:
   ```bash
   VITE_BASE_PATH="/your-repo-name/" npm run build
   ```
2. Deploy the `dist` folder to the `gh-pages` branch:
   ```bash
   VITE_BASE_PATH="/your-repo-name/" npm run deploy:gh-pages
   ```
3. In your repository settings, enable GitHub Pages for the `gh-pages` branch.

## Notes & Next Steps

- Swap the placeholder education/experience/social-link details in `src/data/` and
  `src/constants/` for your real information.
- Add real project screenshots by placing images in `public/projects/` and wiring them into
  `ProjectCard.jsx` (currently uses a text placeholder so the build works without any images).
- Optional libraries mentioned in the original brief (Three.js, tsParticles) were intentionally
  left out to keep the bundle lean — the custom canvas-based neural-network background achieves a
  similar effect at a fraction of the size. They can be added if you want heavier 3D visuals.
