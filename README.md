# PHYNEX (`phynex.in`) — Brand & Prem M Personal Portfolio

Official repository for **[phynex.in](https://phynex.in/)** — the personal tech brand site for **PHYNEX** (`/`) and the developer portfolio for **Prem M** (`/about-me`).

---

## About PHYNEX (`/`)

**PHYNEX** is a personal tech brand founded by **Prem M**, focused on building practical Android apps, full-stack web platforms, media production tools, and privacy-first AI products.

### Flagship Products & Projects
- **NextLink** — Cross-device communication platform connecting mobile and desktop in real time using WebSockets, REST APIs, and MongoDB (`React.js`, `Node.js`, `Android`, `WebSocket`, `MongoDB`).
- **Moon AI** — Privacy-first AI platform with unlimited chats, voice interaction, and image-to-text, built not to learn from user data ([moonai.phynex.in](https://moonai.phynex.in/) · [Google Play](https://play.google.com/store/apps/details?id=com.moonai.app&pcampaignid=web_share)).
- **Phynex Studio** — Browser-based media creation suite for generating `.lrc` synchronized lyrics files, editing audio tracks, and preparing media assets ([studio.phynex.in](https://studio.phynex.in/)).
- **Devotional Music Apps** — Published Android apps on Google Play featuring a custom lyrics-synced audio player with tap-to-seek timestamp jumping.
- **Krishna Crackers** — Online crackers booking website with categorized catalog browsing and order booking ([krishnacrackers.phynex.in](https://krishnacrackers.phynex.in/)).
- **Cashew Cloud** — Mobile-first e-commerce platform with dynamic product filtering and MongoDB-backed cart state.
- **PrepNPlay** — Interview and placement preparation platform built in a 24-hour hackathon at Mailam Engineering College.

### Google Play Apps (`Phynex`)
All Android releases are published under the **[Phynex Developer Profile](https://play.google.com/store/apps/developer?id=Phynex)**:
- **Moon AI**
- **Target - File Transfer**
- **Arya Vysya Pooja Vidhanam**
- **Vel Muruga**
- **Abirami Anthathi**
- **Soundarya Lahari with Lyrics**
- **Jai Shree Ram Comunity**

### Published Patent
- **Multi-Method Device Pairing and Multi-Threaded Data Transfer Over Wi-Fi Direct** *(Published)* — High-speed, secure peer-to-peer file transfer system.

---

## About Prem M (`/about-me`)

Personal developer portfolio for **Prem M** (`Tindivanam, Tamil Nadu, India`):
- **Education**: BSc Computer Science (AI & ML), Takshashila University (`July 2024 – Present`, CGPA `8.7`); Senior Secondary (CBSE), VKM Vidhyalaya (`2021 – 2023`).
- **Internships**:
  - **1M1B | AI + Sustainability Virtual Internship** via IBM SkillsBuild (`2026`)
  - **Codtech IT Solutions** — Full Stack Development Online Internship (`July 2025`)
- **Skills**: Python, Java, Kotlin, HTML, CSS, JavaScript, Node.js, React.js, Flutter, Pandas, NumPy, Matplotlib, Seaborn, Tableau, Clustering, Regression, Android Studio, Google Play Publishing, Arduino Uno, ESP32.
- **IoT & Robotics**: Gesture, voice, app, web, and text-controlled robots; self-balancing, line-follower, and obstacle-detection systems.
- **Achievements & Certifications**: Published Wi-Fi Direct patent, 2nd Place in inter-college coding competition (participated at CIT Chennai, Dhanalakshmi College, SRM, etc.), Mailam 24-Hour Hackathon, X-Cone Hackathon 2024, LinkedIn Learning, Microsoft Applied Skills (Azure AI & Cloud), SkillUp/Simplilearn Cyber Security, Infosys Springboard Python, and 1M1B/IBM SkillsBuild.

### Contact Channels
- **PHYNEX Brand Email**: `phynex.tech@gmail.com`
- **Personal Email**: `prem005m@gmail.com`
- **LinkedIn**: [linkedin.com/in/prem-05m](https://www.linkedin.com/in/prem-05m/)
- **Google Play**: [Phynex Developer Page](https://play.google.com/store/apps/developer?id=Phynex)

---

## Contact Form & Email Routing

- On `/`, the contact form sends directly to **`phynex.tech@gmail.com`**.
- On `/about-me`, the contact form sends directly to **`prem005m@gmail.com`**.
- Includes preset topics plus a **`Custom`** option that reveals a custom topic input field, client-side validation, and a hidden honeypot spam trap.
- **Activation note**: Default delivery uses FormSubmit (`https://formsubmit.co/ajax/<email>`). On the very first submission to each email address, check `phynex.tech@gmail.com` and `prem005m@gmail.com` and click FormSubmit's one-time activation link. Optionally, you can override delivery with Formspree via `VITE_FORMSPREE_ENDPOINT` in `.env`.

---

## Google Search SEO Setup (`phynex.in`)

Already built into the codebase:
- Route-specific `<title>`, `<meta name="description">`, `keywords`, `robots`, canonical URLs (`https://phynex.in/` & `https://phynex.in/about-me`), Open Graph (`og:image`), Twitter cards, and static pre-rendered HTML for `/about-me` via `scripts/postbuild.mjs`.
- Structured JSON-LD (`WebSite`, `Organization`, `SoftwareApplication`, `ProfilePage`, `Person`, `BreadcrumbList`).
- `public/sitemap.xml`, `public/robots.txt`, and `public/og-image.png`.

To complete indexing on Google Search:
1. Open [Google Search Console](https://search.google.com/search-console) and add `https://phynex.in` (Domain or URL prefix property).
2. Verify domain ownership via DNS TXT record (recommended) or paste your verification token into the `google-site-verification` meta tag in `index.html`.
3. Submit `https://phynex.in/sitemap.xml` under **Sitemaps**, then use **URL Inspection -> Request Indexing** for `https://phynex.in/` and `https://phynex.in/about-me`.

---

## Local Development & Deployment

```bash
npm install
npm run dev       # Local dev server (port 6000)
npm run lint      # Run oxlint
npm run build     # Build dist/ + static /about-me/index.html & 404.html
npm run preview   # Preview production build on http://localhost:4173/
```

Content is centralized in [`src/data/projects.js`](src/data/projects.js), [`src/data/profile.js`](src/data/profile.js), and [`src/data/certificates.js`](src/data/certificates.js) (with lazy-loaded WebP thumbnails in `public/certificates/thumbs/`). Ready for deployment on **Vercel** (`vercel.json`), **Netlify** (`public/_redirects`), or **GitHub Pages** (`.github/workflows/deploy.yml`).
