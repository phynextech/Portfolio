// src/pages/AboutMePage.jsx
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Cpu,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Trophy,
} from 'lucide-react';
import { LinkedInIcon } from '../components/icons/TechIcons';
import {
  achievements,
  certifications,
  education,
  experience,
  iotRobotics,
  profile,
  skillGroups,
} from '../data/profile';
import { projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import SectionHeader from '../components/shared/SectionHeader';
import ContactSection from '../components/shared/ContactSection';
import styles from './AboutMePage.module.css';

function isConfiguredUrl(val) {
  return Boolean(val && !val.startsWith('[') && (val.startsWith('http') || val.startsWith('/')));
}

export default function AboutMePage() {
  useDocumentMeta({
    title: 'Prem M — Full-Stack & Android Developer | AI & ML Student',
    description:
      'Personal portfolio of Prem M — BSc CS (AI & ML) student at Takshashila University, Full-Stack & Android developer, AI enthusiast, and founder of PHYNEX.',
    keywords:
      'Prem M, Prem M portfolio, phynex.in/about-me, Takshashila University, BSc CS AI ML, Android Developer, Full Stack Developer, PHYNEX founder, Tindivanam',
    canonical: 'https://phynex.in/about-me',
    ogType: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          url: 'https://phynex.in/about-me',
          mainEntity: { '@id': 'https://phynex.in/about-me#person' },
        },
        {
          '@type': 'Person',
          '@id': 'https://phynex.in/about-me#person',
          name: profile.name,
          url: 'https://phynex.in/about-me',
          jobTitle: 'Full-Stack & Android Developer',
          description: profile.headline,
          email: profile.links.email,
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
          sameAs: [profile.links.linkedin, profile.links.playStore],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'PHYNEX', item: 'https://phynex.in/' },
            { '@type': 'ListItem', position: 2, name: 'About Me — Prem M', item: 'https://phynex.in/about-me' },
          ],
        },
      ],
    },
  });

  const featuredProjects = projects.slice(0, 4);

  return (
    <div className="page-enter">
      {/* PERSONAL HERO */}
      <section className={styles.hero} aria-labelledby="personal-hero-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroMain}>
            <div className={styles.breadcrumbRow}>
              <Link to="/" className={styles.backToBrand}>
                <ArrowLeft size={14} aria-hidden="true" />
                Back to PHYNEX Brand
              </Link>
              <span className={styles.locationChip}>
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <h1 id="personal-hero-title" className={styles.heroName}>
              {profile.name}
            </h1>
            <p className={styles.heroHeadline}>{profile.headline}</p>

            <div className={styles.heroActions}>
              {isConfiguredUrl(profile.links.resumePdf) ? (
                <a
                  href={profile.links.resumePdf}
                  download
                  className="btn btn-primary"
                >
                  <Download size={16} aria-hidden="true" />
                  Download Resume (PDF)
                </a>
              ) : (
                <span
                  className={styles.resumePlaceholder}
                  title="Place your resume PDF in public/ and set profile.links.resumePdf in src/data/profile.js"
                >
                  <Download size={15} aria-hidden="true" />
                  Download Resume (PDF): <code>{profile.links.resumePdf}</code>
                </span>
              )}

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <LinkedInIcon size={16} />
                LinkedIn
              </a>

              <a href={`mailto:${profile.links.email}`} className="btn btn-secondary">
                <Mail size={16} aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          <aside className={`surface-card ${styles.identityCard}`} aria-label="Developer profile card">
            <div className={styles.cardTop}>
              <div className={styles.avatar} aria-hidden="true">
                {profile.initials}
              </div>
              <div>
                <p className={styles.cardName}>{profile.name}</p>
                <p className={styles.cardRole}>Founder, PHYNEX</p>
              </div>
            </div>

            <dl className={styles.factList}>
              <div className={styles.factRow}>
                <dt>Degree</dt>
                <dd>BSc CS (AI &amp; ML)</dd>
              </div>
              <div className={styles.factRow}>
                <dt>University</dt>
                <dd>Takshashila University (CGPA 8.7)</dd>
              </div>
              <div className={styles.factRow}>
                <dt>Location</dt>
                <dd>Tindivanam, Tamil Nadu</dd>
              </div>
              <div className={styles.factRow}>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ABOUT BIO */}
      <section className="section-pad" aria-labelledby="about-bio-heading">
        <div className="container">
          <div className={`surface-card reveal ${styles.bioCard}`}>
            <SectionHeader
              eyebrow="About"
              title={
                <>
                  Builder behind <span className="gradient-text">PHYNEX</span>
                </>
              }
            />
            <h2 id="about-bio-heading" className="sr-only">
              About Prem M
            </h2>
            <div className={styles.bioBody}>
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* EDUCATION & EXPERIENCE */}
      <section className="section-pad" aria-labelledby="journey-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeader
              eyebrow="Background"
              title="Education &amp; Experience"
              subtitle="Academic foundation in AI &amp; Machine Learning paired with hands-on full-stack and AI virtual internships."
            />
          </div>
          <h2 id="journey-heading" className="sr-only">
            Education and Experience
          </h2>

          <div className={styles.twoColGrid}>
            {/* Education */}
            <div className="reveal">
              <h3 className={styles.colHeading}>
                <GraduationCap size={19} aria-hidden="true" />
                Education
              </h3>
              <div className={styles.stackCards}>
                {education.map((edu) => (
                  <article key={edu.id} className={`surface-card ${styles.eduCard}`}>
                    <div className={styles.cardMetaRow}>
                      <span className="status-badge">{edu.period}</span>
                      <span className={styles.gradeTag}>{edu.grade}</span>
                    </div>
                    <h4 className={styles.itemTitle}>{edu.degree}</h4>
                    <p className={styles.itemOrg}>{edu.institution}</p>
                    <p className={styles.itemLoc}>{edu.location}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="reveal">
              <h3 className={styles.colHeading}>
                <Briefcase size={19} aria-hidden="true" />
                Experience Timeline
              </h3>
              <div className={styles.timeline}>
                {experience.map((exp) => (
                  <article key={exp.id} className={`surface-card ${styles.timelineCard}`}>
                    <div className={styles.timelineDot} aria-hidden="true" />
                    <div className={styles.cardMetaRow}>
                      <span className="status-badge">{exp.period}</span>
                      <span className={styles.typeTag}>{exp.type}</span>
                    </div>
                    <h4 className={styles.itemTitle}>{exp.role}</h4>
                    <p className={styles.itemOrg}>{exp.organization}</p>
                    <ul className={styles.bulletList}>
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* FEATURED PROJECTS (REUSING BRAND DATA) */}
      <section className="section-pad" aria-labelledby="featured-projects-heading">
        <div className="container">
          <div className={`reveal ${styles.featuredHeaderRow}`}>
            <SectionHeader
              eyebrow="Selected Work"
              title="Featured Projects"
              subtitle="Products built and shipped under PHYNEX. Explore detailed mockups and architecture on the brand page."
            />
            <Link to="/#products" className="btn btn-secondary btn-sm">
              View All on Brand Page
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <h2 id="featured-projects-heading" className="sr-only">
            Featured Projects
          </h2>

          <div className={styles.featuredGrid}>
            {featuredProjects.map((project) => (
              <article key={project.id} className={`surface-card reveal ${styles.miniProjectCard}`}>
                <div className={styles.cardMetaRow}>
                  <span className="status-badge">{project.status}</span>
                  <span className={styles.dateMono}>{project.date}</span>
                </div>
                <h3 className={styles.itemTitle}>{project.name}</h3>
                <p className={styles.miniDesc}>{project.shortDescription}</p>
                <div className={styles.chipWrap}>
                  {project.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <Link to="/#products" className={styles.projectJumpLink}>
                  Inspect on PHYNEX
                  <ExternalLink size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* SKILLS GROUPED */}
      <section className="section-pad" aria-labelledby="skills-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeader
              eyebrow="Capabilities"
              title="Technical Skills"
              subtitle="Organized across languages, frameworks, data/ML tooling, mobile publishing, and embedded hardware."
            />
          </div>
          <h2 id="skills-heading" className="sr-only">
            Technical Skills
          </h2>

          <div className={styles.skillsGrid}>
            {skillGroups.map((group) => (
              <article key={group.id} className={`surface-card reveal ${styles.skillGroupCard}`}>
                <h3 className={styles.skillGroupTitle}>{group.title}</h3>
                <div className={styles.chipWrap}>
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* IOT & ROBOTICS */}
      <section className="section-pad" aria-labelledby="iot-heading">
        <div className="container">
          <div className={`surface-card reveal ${styles.iotCard}`}>
            <div className={styles.iotHeader}>
              <div className={styles.iotIcon}>
                <Cpu size={22} aria-hidden="true" />
              </div>
              <div>
                <h2 id="iot-heading" className={styles.iotTitle}>
                  {iotRobotics.title}
                </h2>
                <p className={styles.iotSubtitle}>{iotRobotics.subtitle}</p>
              </div>
            </div>

            <div className={styles.iotColumns}>
              <div className={styles.iotSubBox}>
                <h3>Control Interfaces</h3>
                <div className={styles.chipWrap}>
                  {iotRobotics.controlModes.map((mode) => (
                    <span key={mode} className="chip">
                      {mode}
                    </span>
                  ))}
                </div>
              </div>
              <div className={styles.iotSubBox}>
                <h3>Autonomous &amp; Sensor Modes</h3>
                <div className={styles.chipWrap}>
                  {iotRobotics.autonomousCapabilities.map((cap) => (
                    <span key={cap} className="chip">
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ACHIEVEMENTS & HACKATHONS */}
      <section id="achievements" className="section-pad" aria-labelledby="achievements-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeader
              eyebrow="Milestones"
              title="Achievements &amp; Hackathons"
              subtitle="Patent publication, inter-college coding competitions, and rapid hackathon prototyping."
            />
          </div>
          <h2 id="achievements-heading" className="sr-only">
            Achievements and Hackathons
          </h2>

          <div className={styles.achievementsGrid}>
            {achievements.map((item) => (
              <article key={item.id} className={`surface-card reveal ${styles.achievementCard}`}>
                <div className={styles.cardMetaRow}>
                  <span className="status-badge">
                    <Trophy size={13} aria-hidden="true" />
                    {item.badge}
                  </span>
                </div>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.miniDesc}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* CERTIFICATIONS */}
      <section className="section-pad" aria-labelledby="certs-heading">
        <div className="container">
          <div className="reveal">
            <SectionHeader
              eyebrow="Credentials"
              title="Certifications"
              subtitle="Verified credentials across software development, Azure AI &amp; cloud services, cybersecurity, and sustainability."
            />
          </div>
          <h2 id="certs-heading" className="sr-only">
            Certifications
          </h2>

          <div className={styles.certsGrid}>
            {certifications.map((cert) => (
              <article key={cert.id} className={`surface-card reveal ${styles.certCard}`}>
                <div className={styles.certHeader}>
                  <div className={styles.certIcon}>
                    {cert.id === 'microsoft-applied-skills' ? (
                      <BadgeCheck size={19} aria-hidden="true" />
                    ) : (
                      <Award size={19} aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className={styles.certProvider}>{cert.provider}</h3>
                    <p className={styles.certCategory}>{cert.category}</p>
                  </div>
                </div>
                <ul className={styles.bulletList}>
                  {cert.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* CONTACT */}
      <ContactSection variant="personal" />
    </div>
  );
}
