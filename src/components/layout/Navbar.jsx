// src/components/layout/Navbar.jsx
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { PhynexLogo } from '../icons/TechIcons';
import styles from './Navbar.module.css';

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const isAboutPage = normalizedPath === '/about-me';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleHashNav = (e, targetPath, hash) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== targetPath) {
      navigate(`${targetPath}${hash}`);
      return;
    }
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactNav = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact');
    }
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandGroup}>
          <Link to="/" className={styles.logo} aria-label="PHYNEX Home">
            <PhynexLogo size={30} />
            <span className={styles.logoText}>PHYNEX</span>
          </Link>
          <span className={styles.modeTag} aria-label="Current site section">
            {isAboutPage ? 'Prem M · Portfolio' : 'Brand & Products'}
          </span>
        </div>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <Link
            to="/"
            className={`${styles.navLink} ${normalizedPath === '/' ? styles.active : ''}`}
          >
            Home
          </Link>
          <a
            href="/#products"
            onClick={(e) => handleHashNav(e, '/', '#products')}
            className={styles.navLink}
          >
            Products
          </a>
          <Link
            to="/about-me"
            className={`${styles.navLink} ${isAboutPage ? styles.active : ''}`}
          >
            About Me
          </Link>
          <a
            href="#contact"
            onClick={handleContactNav}
            className={styles.navLink}
          >
            Contact
          </a>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.themeBtn}
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <a href="#contact" onClick={handleContactNav} className={`btn btn-primary btn-sm ${styles.ctaBtn}`}>
            Hire / Contact
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`${styles.mobileDrawer} ${mobileOpen ? styles.mobileOpen : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav className={styles.mobileLinks} aria-label="Mobile navigation">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className={`${styles.mobileLink} ${normalizedPath === '/' ? styles.mobileActive : ''}`}
          >
            Home (Brand)
          </Link>
          <a
            href="/#products"
            onClick={(e) => handleHashNav(e, '/', '#products')}
            className={styles.mobileLink}
          >
            Products
          </a>
          <Link
            to="/about-me"
            onClick={() => setMobileOpen(false)}
            className={`${styles.mobileLink} ${isAboutPage ? styles.mobileActive : ''}`}
          >
            About Me (Prem M)
          </Link>
          <a
            href="#contact"
            onClick={handleContactNav}
            className={styles.mobileLink}
          >
            Contact
          </a>
          <a
            href="#contact"
            onClick={handleContactNav}
            className={`btn btn-primary ${styles.mobileCta}`}
          >
            Hire / Contact
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
