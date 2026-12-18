# PHYNEX (`phynex.in`) — Brand & Personal Portfolio

Production website for **PHYNEX** (`/`), a personal tech brand founded by **Prem M**, paired with Prem M's personal developer portfolio (`/about-me`).

## Tech Stack

- **Framework**: React 19 + Vite 8
- **Routing**: `react-router-dom` (`/`, `/about-me`, `*` 404)
- **Styling**: CSS Modules + CSS custom properties (`dark` and `light` themes respecting `prefers-color-scheme`)
- **Icons**: `lucide-react` + inline SVG brand marks (`src/components/icons/TechIcons.jsx`)
- **Linting**: `oxlint`

## Project Structure

```text
public/
  _redirects             # Netlify SPA rewrite
  favicon.svg            # PHYNEX SVG favicon
  robots.txt             # Search engine crawl rules
  site.webmanifest       # Web app manifest
  sitemap.xml            # Sitemap for / and /about-me
scripts/
  postbuild.mjs          # Generates dist/about-me/index.html & dist/404.html
src/
  components/
    icons/TechIcons.jsx  # PHYNEX logo & tech stack SVGs
    layout/              # Layout, Navbar, Footer
    shared/              # ContactSection, DeviceMockup, SectionHeader
  data/
    projects.js          # PHYNEX brand info, products, tech stack, patent
    profile.js           # Prem M bio, education, experience, skills, certs
  hooks/
    useDocumentMeta.js   # Per-route title, meta description, canonical, OG, JSON-LD
    useScrollReveal.js   # IntersectionObserver reveal (respects prefers-reduced-motion)
    useTheme.js          # Dark/light theme state + persistence
  pages/
    BrandPage.jsx        # Home route (/)
    AboutMePage.jsx      # Personal portfolio route (/about-me)
    NotFoundPage.jsx     # Custom 404 page
  styles/
    tokens.css           # Design tokens (dark/light themes)
    globals.css          # Base styles, buttons, chips, reveal animations
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional for local preview)**

   Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   Set `VITE_FORMSPREE_ENDPOINT` to your Formspree form URL (e.g. `https://formspree.io/f/yourFormId`) so the contact form submits directly via Formspree. Without it, the form safely guides visitors to send via their email client.

3. **Run development server**

   ```bash
   npm run dev
   ```

4. **Lint & build**

   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

## Updating Content

- **Brand & Projects**: Edit `src/data/projects.js` to add/update products, tech tags, Google Play links, GitHub URLs, or patent reference numbers.
- **Personal Portfolio**: Edit `src/data/profile.js` to update bio, education, experience, skills, certifications, or resume PDF path (`public/resume.pdf` -> `'/resume.pdf'`).

## Deployment (Custom Domain: `phynex.in`)

### Vercel
1. Import the Git repository in Vercel.
2. Framework preset: **Vite** (`npm run build`, output directory: `dist`).
3. Add `VITE_FORMSPREE_ENDPOINT` in **Project Settings -> Environment Variables**.
4. `vercel.json` is already included with SPA rewrites and security headers.
5. Add custom domain `phynex.in` (and `www.phynex.in`) in **Settings -> Domains** and point your DNS `A` / `CNAME` records as instructed by Vercel.

### Netlify
1. Connect the repository in Netlify (build command: `npm run build`, publish directory: `dist`).
2. `public/_redirects` is already included for SPA routing (`/* /index.html 200`).
3. Add `VITE_FORMSPREE_ENDPOINT` under **Site configuration -> Environment variables**.
4. Add `phynex.in` under **Domain management** and update your DNS records.

### GitHub Pages
- `.github/workflows/deploy.yml` builds and deploys `./dist`.
- `scripts/postbuild.mjs` automatically creates `dist/about-me/index.html` and `dist/404.html` so `/about-me` and client routes resolve cleanly on GitHub Pages.
- If using a custom domain on GitHub Pages, add `public/CNAME` containing `phynex.in`.
