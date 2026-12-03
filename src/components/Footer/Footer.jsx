import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copyright}>
          &copy; {currentYear} Praveen Kumar. Crafted with precision.
        </p>
        <div className={styles.divider} />
        <p className={styles.tagline}>
          Built on the <span>Antigravity</span> design system.
        </p>
      </div>
    </footer>
  );
}
