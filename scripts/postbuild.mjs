// scripts/postbuild.mjs
// Generates route-specific static HTML shells in dist/ for SEO crawlers and GitHub Pages / static hosts:
// - dist/about-me/index.html with Prem M title, description, canonical, OG tags, and Person JSON-LD
// - dist/404.html fallback for client-side routing

import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

const aboutTitle = 'Prem M — Full-Stack &amp; Android Developer | AI &amp; ML Student';
const aboutDesc =
  'Personal portfolio of Prem M — BSc CS (AI &amp; ML) student at Takshashila University, Full-Stack &amp; Android developer, AI enthusiast, and founder of PHYNEX.';
const aboutUrl = 'https://phynex.in/about-me';
const aboutJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Prem M',
  url: aboutUrl,
  jobTitle: 'Full-Stack & Android Developer',
  description: 'BSc CS (AI & ML) student | Full-stack & Android developer | AI enthusiast',
  email: 'prem005m@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tindivanam',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Takshashila University',
  },
  founder: {
    '@type': 'Organization',
    name: 'PHYNEX',
    url: 'https://phynex.in/',
  },
  sameAs: ['https://www.linkedin.com/in/prem-05m/'],
});

let aboutHtml = baseHtml
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${aboutTitle}</title>`)
  .replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${aboutDesc}" />`
  )
  .replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${aboutUrl}" />`
  )
  .replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="profile" />`
  )
  .replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${aboutTitle}" />`
  )
  .replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${aboutDesc}" />`
  )
  .replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${aboutUrl}" />`
  )
  .replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${aboutTitle}" />`
  )
  .replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${aboutDesc}" />`
  )
  .replace(
    /<script type="application\/ld\+json" data-route-jsonld="true">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" data-route-jsonld="true">${aboutJsonLd}</script>`
  );

const aboutDir = path.join(distDir, 'about-me');
fs.mkdirSync(aboutDir, { recursive: true });
fs.writeFileSync(path.join(aboutDir, 'index.html'), aboutHtml, 'utf8');

// Copy base SPA shell to 404.html for GitHub Pages fallback
fs.copyFileSync(indexHtmlPath, path.join(distDir, '404.html'));

console.log('Generated dist/about-me/index.html and dist/404.html');
