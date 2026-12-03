import { useState, useEffect } from 'react';
import { navLinks, personalInfo } from '../../data/portfolio';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scrolling to add/remove styles and update progress bar
  useEffect(() => {
    const handleScroll = () => {
      // Background change trigger
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Calculation of scroll progress percentage
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
      <div className={styles.container}>
        {/* Brand Logo */}
        <a href="#hero" className={styles.logo} onClick={(e) => handleLinkClick(e, 'hero')}>
          P<span>K</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className={styles.navLinks}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={styles.navLink}
                onClick={(e) => handleLinkClick(e, link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Contact CTA in Desktop */}
        <div className={styles.ctaWrapper}>
          <a
            href="#contact"
            className={styles.ctaButton}
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            Connect
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className={styles.mobileToggle}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <div className={`${styles.bar} ${isMobileMenuOpen ? styles.bar1 : ''}`} />
          <div className={`${styles.bar} ${isMobileMenuOpen ? styles.bar2 : ''}`} />
          <div className={`${styles.bar} ${isMobileMenuOpen ? styles.bar3 : ''}`} />
        </button>
      </div>

      {/* Mobile Fullscreen Menu Overlay */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileVisible : ''}`}>
        <ul className={styles.mobileNavLinks}>
          {navLinks.map((link, idx) => (
            <li key={link.id} style={{ animationDelay: `${idx * 0.1}s` }}>
              <a
                href={`#${link.id}`}
                className={styles.mobileNavLink}
                onClick={(e) => handleLinkClick(e, link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.mobileMenuFooter}>
          <p>{personalInfo.email}</p>
        </div>
      </div>

      {/* Thin Scroll Progress Indicator */}
      <div className={styles.progressBar} style={{ width: `${scrollProgress}%` }} />
    </nav>
  );
}
