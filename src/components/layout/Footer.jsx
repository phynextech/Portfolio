// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { brandInfo } from '../../data/projects';
import { profile } from '../../data/profile';
import { PhynexLogo } from '../icons/TechIcons';
import styles from './Footer.module.css';

function isConfiguredUrl(val) {
  return Boolean(val && !val.startsWith('[') && (val.startsWith('http') || val.startsWith('/')));
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Link to="/" className={styles.logo}>
            <PhynexLogo size={26} />
            <span>{brandInfo.name}</span>
          </Link>
          <p className={styles.tagline}>{brandInfo.tagline}</p>
          <p className={styles.meta}>
            Founded by <Link to="/about-me" className={styles.inlineLink}>{profile.name}</Link> · {profile.location}
          </p>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.colTitle}>Explore</h3>
          <ul className={styles.list}>
            <li><Link to="/">PHYNEX Brand</Link></li>
            <li><Link to="/#products">Products &amp; Projects</Link></li>
            <li><Link to="/about-me">About Prem M</Link></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.colTitle}>Connect</h3>
          <ul className={styles.list}>
            <li>
              <a href={`mailto:${brandInfo.links.email}`}>Brand: {brandInfo.links.email}</a>
            </li>
            <li>
              <a href={`mailto:${profile.links.email}`}>Personal: {profile.links.email}</a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ({profile.links.linkedinHandle})
              </a>
            </li>
            <li>
              {isConfiguredUrl(brandInfo.links.github) ? (
                <a href={brandInfo.links.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              ) : (
                <span className={styles.placeholderItem} title="Replace [GITHUB_URL] in src/data/projects.js">
                  GitHub: <code>{brandInfo.links.github}</code>
                </span>
              )}
            </li>
            <li>
              {isConfiguredUrl(brandInfo.links.playStoreDeveloper) ? (
                <a href={brandInfo.links.playStoreDeveloper} target="_blank" rel="noopener noreferrer">
                  Google Play Developer (Phynex)
                </a>
              ) : (
                <span className={styles.placeholderItem} title="Replace [PLAY_STORE_LINK] in src/data/projects.js">
                  Play Store: <code>{brandInfo.links.playStoreDeveloper}</code>
                </span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottomBar}`}>
        <p>© {year} {brandInfo.name}. Built by {profile.name}.</p>
        <p className={styles.domain}>phynex.in</p>
      </div>
    </footer>
  );
}
