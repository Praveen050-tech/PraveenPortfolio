import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './SectionHeading.module.css';

export default function SectionHeading({
  title,
  subtitle,
  align = 'center', // 'left' | 'center'
}) {
  // Use scroll animation for the entire heading block
  const containerRef = useScrollAnimation({
    animation: 'fadeUp',
    duration: 0.8,
    stagger: 0.1,
    childSelector: `h2, p, .line`
  });

  const alignmentClass = align === 'left' ? styles.alignLeft : styles.alignCenter;

  return (
    <div ref={containerRef} className={`${styles.headingContainer} ${alignmentClass}`}>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <h2 className={styles.title}>{title}</h2>
      <div className={`${styles.line} line`} />
    </div>
  );
}
