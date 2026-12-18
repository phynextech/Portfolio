// src/components/shared/CertificationsSection.jsx
import { useEffect, useMemo, useState } from 'react';
import { Award, BadgeCheck, ExternalLink, FileText, Star, X } from 'lucide-react';
import {
  certificateCategories,
  certificates,
  linkedInLearningSummary,
} from '../../data/certificates';
import { LinkedInIcon } from '../icons/TechIcons';
import SectionHeader from './SectionHeader';
import styles from './CertificationsSection.module.css';

function isConfiguredUrl(val) {
  return Boolean(val && !val.startsWith('[') && (val.startsWith('http') || val.startsWith('/')));
}

export default function CertificationsSection() {
  const [activeTab, setActiveTab] = useState(certificateCategories[0]);
  const [showAllByTab, setShowAllByTab] = useState({});
  const [selectedCert, setSelectedCert] = useState(null);

  const groupedByCategory = useMemo(() => {
    const map = {};
    for (const cat of certificateCategories) {
      const items = certificates
        .filter((item) => item.category === cat)
        .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
      map[cat] = items;
    }
    return map;
  }, []);

  const currentItems = groupedByCategory[activeTab] || [];
  const featuredItems = currentItems.filter((item) => item.featured);
  const hasNonFeatured = currentItems.some((item) => !item.featured);
  const canToggleShowAll = featuredItems.length > 0 && hasNonFeatured;
  const isExpanded = Boolean(showAllByTab[activeTab]);
  const visibleItems =
    canToggleShowAll && !isExpanded ? featuredItems : currentItems;

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  const handleTabKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = certificateCategories[(index + 1) % certificateCategories.length];
      setActiveTab(next);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev =
        certificateCategories[
          (index - 1 + certificateCategories.length) % certificateCategories.length
        ];
      setActiveTab(prev);
    }
  };

  return (
    <section id="certifications" className="section-pad" aria-labelledby="certifications-heading">
      <div className="container">
        <div className="reveal">
          <SectionHeader
            eyebrow="Credentials"
            title="Certifications &amp; Training"
            subtitle="Organized by discipline across AI, Cloud, Web, Databases, Cybersecurity, Programming, Industry Experience, and Hackathons."
          />
        </div>
        <h2 id="certifications-heading" className="sr-only">
          Certifications
        </h2>

        {/* LinkedIn Learning Summary Card */}
        <article className={`surface-card reveal ${styles.summaryCard}`}>
          <div className={styles.summaryLeft}>
            <div className={styles.summaryIcon} aria-hidden="true">
              <LinkedInIcon size={22} />
            </div>
            <div>
              <div className={styles.summaryBadges}>
                <span className="status-badge">{linkedInLearningSummary.provider}</span>
                <span className={styles.summaryStat}>{linkedInLearningSummary.headline}</span>
              </div>
              <p className={styles.summaryDesc}>{linkedInLearningSummary.description}</p>
            </div>
          </div>
          <a
            href={linkedInLearningSummary.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <LinkedInIcon size={15} />
            {linkedInLearningSummary.profileHandle}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </article>

        {/* Category Tabs */}
        <div
          className={styles.tabsWrapper}
          role="tablist"
          aria-label="Certificate categories"
        >
          {certificateCategories.map((category, index) => {
            const count = groupedByCategory[category]?.length || 0;
            const isActive = activeTab === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                id={`cert-tab-${index}`}
                aria-selected={isActive}
                aria-controls="cert-tabpanel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(category)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`${styles.tabBtn} ${isActive ? styles.tabActive : ''}`}
              >
                <span>{category}</span>
                <span className={styles.tabCount}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel */}
        <div
          id="cert-tabpanel"
          role="tabpanel"
          aria-labelledby={`cert-tab-${certificateCategories.indexOf(activeTab)}`}
          className={styles.panel}
        >
          <div className={styles.certsGrid}>
            {visibleItems.map((cert) => (
              <article key={cert.id} className={`surface-card ${styles.certCard}`}>
                <div className={styles.thumbWrap}>
                  <img
                    src={cert.thumbnail}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    loading="lazy"
                    decoding="async"
                    width={480}
                    height={270}
                    className={styles.thumbImg}
                  />
                  {cert.featured && (
                    <span className={styles.featuredBadge}>
                      <Star size={11} aria-hidden="true" />
                      Featured
                    </span>
                  )}
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.issuerRow}>
                    <span className={styles.issuer}>
                      {cert.issuer.includes('Microsoft') ? (
                        <BadgeCheck size={14} aria-hidden="true" />
                      ) : (
                        <Award size={14} aria-hidden="true" />
                      )}
                      {cert.issuer}
                    </span>
                    <span className={styles.date}>{cert.date}</span>
                  </div>

                  <h3 className={styles.certTitle}>{cert.title}</h3>

                  <div className={styles.cardActions}>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="btn btn-secondary btn-sm"
                    >
                      <FileText size={14} aria-hidden="true" />
                      View certificate
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {canToggleShowAll && (
            <div className={styles.showAllRow}>
              <button
                type="button"
                onClick={() =>
                  setShowAllByTab((prev) => ({ ...prev, [activeTab]: !isExpanded }))
                }
                className="btn btn-secondary btn-sm"
              >
                {isExpanded
                  ? `Show featured only (${featuredItems.length})`
                  : `Show all (${currentItems.length})`}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Certificate Modal (never embeds PDFs inline) */}
      {selectedCert && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setSelectedCert(null)}
          role="presentation"
        >
          <div
            className={`surface-card ${styles.modal}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div>
                <span className="status-badge">{selectedCert.category}</span>
                <h3 id="cert-modal-title" className={styles.modalTitle}>
                  {selectedCert.title}
                </h3>
                <p className={styles.modalMeta}>
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
              </div>
              <button
                type="button"
                className={styles.closeModalBtn}
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.modalThumbWrap}>
              <img
                src={selectedCert.thumbnail}
                alt={`${selectedCert.title} preview`}
                width={480}
                height={270}
                className={styles.modalThumb}
              />
            </div>

            <div className={styles.modalActions}>
              {isConfiguredUrl(selectedCert.file) ? (
                <a
                  href={selectedCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Open PDF in New Tab
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className={styles.placeholderNotice}>
                  PDF file placeholder: <code>{selectedCert.file}</code> — add your PDF to{' '}
                  <code>public/certificates/</code> and update <code>src/data/certificates.js</code>.
                </span>
              )}

              {isConfiguredUrl(selectedCert.verifyUrl) ? (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Verify Credential
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="chip">
                  Verify URL: <code>{selectedCert.verifyUrl}</code>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
