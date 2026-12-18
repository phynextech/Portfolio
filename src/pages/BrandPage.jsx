// src/pages/BrandPage.jsx
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Globe,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
} from 'lucide-react';
import {
  brandInfo,
  capabilities,
  patentHighlight,
  playStoreApps,
  projects,
  techStack,
} from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import SectionHeader from '../components/shared/SectionHeader';
import DeviceMockup from '../components/shared/DeviceMockup';
import ContactSection from '../components/shared/ContactSection';
import { TechIcon } from '../components/icons/TechIcons';
import styles from './BrandPage.module.css';

const capabilityIcons = {
  'mobile-apps': Smartphone,
  'web-platforms': Globe,
  'ai-projects': Sparkles,
};

function isConfiguredUrl(val) {
  return Boolean(val && !val.startsWith('[') && (val.startsWith('http') || val.startsWith('/')));
}

export default function BrandPage() {
  useDocumentMeta({
    title: 'PHYNEX — Mobile Apps, Web Platforms & AI Products',
    description:
      'PHYNEX (phynex.in) is a personal tech brand by Prem M building Moon AI, NextLink, Phynex Studio, Krishna Crackers, and 7 Android apps on Google Play.',
    keywords:
      'PHYNEX, phynex.in, Prem M, Moon AI, NextLink, Phynex Studio, Krishna Crackers, Devotional Music Apps, Android Developer, Full Stack Developer, AI Engineer',
    canonical: `${brandInfo.domain}/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': 'https://phynex.in/#website',
          url: 'https://phynex.in/',
          name: 'PHYNEX',
          description: brandInfo.description,
          publisher: { '@id': 'https://phynex.in/#organization' },
        },
        {
          '@type': 'Organization',
          '@id': 'https://phynex.in/#organization',
          name: 'PHYNEX',
          url: 'https://phynex.in/',
          logo: 'https://phynex.in/favicon.svg',
          description: brandInfo.description,
          email: brandInfo.links.email,
          sameAs: [brandInfo.links.playStoreDeveloper, brandInfo.links.linkedin],
          founder: {
            '@type': 'Person',
            name: 'Prem M',
            url: 'https://phynex.in/about-me',
            sameAs: [brandInfo.links.linkedin],
          },
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Moon AI',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'Web, Android',
          url: 'https://moonai.phynex.in/',
          downloadUrl:
            'https://play.google.com/store/apps/details?id=com.moonai.app&pcampaignid=web_share',
          author: { '@id': 'https://phynex.in/#organization' },
        },
        {
          '@type': 'WebApplication',
          name: 'Phynex Studio',
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Web',
          url: 'https://studio.phynex.in/',
          author: { '@id': 'https://phynex.in/#organization' },
        },
      ],
    },
  });

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className={styles.hero} aria-labelledby="brand-hero-title">
        <div className={styles.heroGridBg} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroBadgeRow}>
            <span className="status-badge">
              <span className={styles.liveDot} aria-hidden="true" />
              Personal Tech Brand
            </span>
            <Link to="/about-me" className={styles.founderChip}>
              <User size={14} aria-hidden="true" />
              Founded by {brandInfo.founderName}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <h1 id="brand-hero-title" className={styles.wordmark}>
            <span className="gradient-text">{brandInfo.name}</span>
          </h1>

          <p className={styles.tagline}>{brandInfo.tagline}</p>

          <p className={styles.lead}>
            From published Google Play Android apps and cross-device WebSocket platforms to
            privacy-first AI tools and patented Wi-Fi Direct data transfer research.
          </p>

          <div className={styles.heroActions}>
            <a href="#products" className="btn btn-primary">
              View Products
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact
            </a>
            <Link to="/about-me" className={styles.textLink}>
              Explore Prem M&apos;s Portfolio
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.metricStrip} aria-label="PHYNEX highlights">
            <div className={styles.metricItem}>
              <strong>{playStoreApps.length} Apps on Google Play</strong>
              <span>Published under Phynex developer profile</span>
            </div>
            <div className={styles.metricDivider} aria-hidden="true" />
            <div className={styles.metricItem}>
              <strong>Published Patent</strong>
              <span>Wi-Fi Direct Multi-Threaded Transfer</span>
            </div>
            <div className={styles.metricDivider} aria-hidden="true" />
            <div className={styles.metricItem}>
              <strong>Full Stack, Media &amp; AI</strong>
              <span>NextLink, Moon AI, Phynex Studio &amp; Web</span>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* WHAT WE BUILD */}
      <section className="section-pad" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeader
              eyebrow="What We Build"
              title="Focused across mobile, web, and applied AI"
              subtitle="Every PHYNEX product is engineered from the ground up with clean architecture, real-world usability, and strong privacy defaults."
            />
          </div>
          <h2 id="capabilities-heading" className="sr-only">
            Core capabilities
          </h2>

          <div className={styles.capabilitiesGrid}>
            {capabilities.map((cap) => {
              const Icon = capabilityIcons[cap.id] || Cpu;
              return (
                <article key={cap.id} className={`surface-card reveal ${styles.capCard}`}>
                  <div className={styles.capIcon}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className={styles.capTitle}>{cap.title}</h3>
                  <p className={styles.capSub}>{cap.subtitle}</p>
                  <p className={styles.capDesc}>{cap.description}</p>
                  <ul className={styles.capHighlights}>
                    {cap.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* PRODUCTS / PROJECTS SHOWCASE */}
      <section id="products" className="section-pad" aria-labelledby="products-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeader
              eyebrow="Products &amp; Projects"
              title={
                <>
                  Shipped under <span className="gradient-text">PHYNEX</span>
                </>
              }
              subtitle="Flagship cross-device software, published Android applications, privacy-first AI tooling, and rapid hackathon builds."
            />
          </div>
          <h2 id="products-heading" className="sr-only">
            PHYNEX products and projects
          </h2>

          <div className={styles.projectsGrid}>
            {projects.map((project, idx) => {
              const isFeaturedFirst = idx === 0;
              return (
                <article
                  key={project.id}
                  className={`surface-card reveal ${styles.projectCard} ${
                    isFeaturedFirst ? styles.projectCardWide : ''
                  }`}
                >
                  <div className={styles.projectMockupCol}>
                    <DeviceMockup
                      type={project.mockupType}
                      meta={project.mockupMeta}
                      projectName={project.name}
                    />
                  </div>

                  <div className={styles.projectBody}>
                    <div className={styles.projectTopMeta}>
                      <span className="status-badge">{project.status}</span>
                      <span className={styles.projectDate}>{project.date}</span>
                    </div>

                    <h3 className={styles.projectName}>{project.name}</h3>
                    <p className={styles.projectCategory}>{project.category}</p>
                    <p className={styles.projectDesc}>{project.description}</p>

                    {project.appsList && (
                      <div className={styles.appsListWrap}>
                        <p className={styles.appsListLabel}>Published Titles on Google Play:</p>
                        <div className={styles.appsPills}>
                          {project.appsList.map((appItem) => (
                            <a
                              key={appItem.name}
                              href={appItem.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.appTitlePill}
                            >
                              {appItem.name}
                              <ExternalLink size={11} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <ul className={styles.projectHighlights}>
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>

                    <div className={styles.techRow} aria-label="Technologies used">
                      {project.tech.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className={styles.projectLinks}>
                      {project.links?.live &&
                        (isConfiguredUrl(project.links.live) ? (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                          >
                            Visit Website
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            className={styles.placeholderBtn}
                            title="Update live URL in src/data/projects.js"
                          >
                            Live URL: <code>{project.links.live}</code>
                          </span>
                        ))}

                      {project.links?.playStore &&
                        (isConfiguredUrl(project.links.playStore) ? (
                          <a
                            href={project.links.playStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn btn-sm ${
                              isConfiguredUrl(project.links.live) ? 'btn-secondary' : 'btn-primary'
                            }`}
                          >
                            View on Google Play
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            className={styles.placeholderBtn}
                            title="Replace [PLAY_STORE_LINK] in src/data/projects.js"
                          >
                            Google Play: <code>{project.links.playStore}</code>
                          </span>
                        ))}

                      {project.links?.github &&
                        (isConfiguredUrl(project.links.github) ? (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                          >
                            Source Code
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            className={styles.placeholderBtn}
                            title="Update [GITHUB_URL] in src/data/projects.js"
                          >
                            Repo: <code>{project.links.github}</code>
                          </span>
                        ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* GOOGLE PLAY DEVELOPER DIRECTORY */}
      <section className="section-pad" aria-labelledby="playstore-heading">
        <div className="container">
          <div className={`reveal ${styles.playHeaderRow}`}>
            <SectionHeader
              eyebrow="Google Play Store"
              title={
                <>
                  All <span className="gradient-text">Phynex</span> Android Apps
                </>
              }
              subtitle="Every Android application published under the Phynex Google Play developer profile — spanning AI, Wi-Fi/file transfer utilities, and devotional lyrics-synced music players."
            />
            <a
              href={brandInfo.links.playStoreDeveloper}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Open Phynex on Play Store
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
          <h2 id="playstore-heading" className="sr-only">
            Phynex Google Play Apps
          </h2>

          <div className={styles.playGrid}>
            {playStoreApps.map((app) => (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`surface-card reveal ${styles.playAppCard}`}
              >
                <div className={styles.playAppTop}>
                  <span className={styles.playAppCategory}>{app.category}</span>
                  <ExternalLink size={15} className={styles.playAppArrow} aria-hidden="true" />
                </div>
                <h3 className={styles.playAppName}>{app.name}</h3>
                <span className={styles.playAppCta}>View on Google Play</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* TECH STACK STRIP */}
      <section className="section-pad" aria-labelledby="stack-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeader
              eyebrow="Technology Stack"
              title="Tools powering PHYNEX builds"
              subtitle="Cross-platform languages, web frameworks, databases, and embedded hardware used across products."
            />
          </div>
          <h2 id="stack-heading" className="sr-only">
            Technology stack
          </h2>

          <div className={`${styles.stackStrip} reveal`}>
            {techStack.map((tech) => (
              <div key={tech.id} className={styles.stackItem}>
                <TechIcon id={tech.id} size={22} />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* PATENT HIGHLIGHT */}
      <section className="section-pad" aria-labelledby="patent-heading">
        <div className="container">
          <article className={`surface-card reveal ${styles.patentCard}`}>
            <div className={styles.patentTop}>
              <div className={styles.patentBadgeWrap}>
                <ShieldCheck size={20} className={styles.patentIcon} aria-hidden="true" />
                <span className="status-badge">{patentHighlight.status}</span>
              </div>
              <span className={styles.patentRef}>
                Ref: <code>{patentHighlight.reference}</code>
              </span>
            </div>

            <h2 id="patent-heading" className={styles.patentTitle}>
              {patentHighlight.title}
            </h2>
            <p className={styles.patentSummary}>{patentHighlight.summary}</p>

            <div className={styles.patentGrid}>
              {patentHighlight.highlights.map((point) => (
                <div key={point} className={styles.patentPoint}>
                  <span className={styles.pointDot} aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className={styles.patentFooter}>
              <Link to="/about-me#achievements" className="btn btn-secondary btn-sm">
                View Inventor Profile &amp; Achievements
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <hr className="section-divider" />

      {/* CONTACT */}
      <ContactSection variant="brand" />
    </div>
  );
}
