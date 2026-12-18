// src/pages/NotFoundPage.jsx
import { Link } from 'react-router-dom';
import { ArrowLeft, User } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  useDocumentMeta({
    title: '404 — Page Not Found | PHYNEX',
    description: 'The requested page could not be found on phynex.in.',
    canonical: 'https://phynex.in/404',
    robots: 'noindex, follow',
  });

  return (
    <section className={`section-pad ${styles.wrapper}`} aria-labelledby="not-found-title">
      <div className="container">
        <div className={`surface-card ${styles.card}`}>
          <p className={styles.code}>404</p>
          <h1 id="not-found-title" className={styles.title}>
            Page not found
          </h1>
          <p className={styles.desc}>
            The route you requested does not exist or may have moved. Head back to the PHYNEX brand
            home or view Prem M&apos;s personal portfolio.
          </p>
          <div className={styles.actions}>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to PHYNEX Home
            </Link>
            <Link to="/about-me" className="btn btn-secondary">
              <User size={16} aria-hidden="true" />
              Go to About Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
