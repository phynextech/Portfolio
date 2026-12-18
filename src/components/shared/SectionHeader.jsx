// src/components/shared/SectionHeader.jsx
import styles from './SectionHeader.module.css';

export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <div className={`${styles.header} ${align === 'center' ? styles.center : ''}`}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
