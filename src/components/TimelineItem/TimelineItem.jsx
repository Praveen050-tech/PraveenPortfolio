import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import GlassCard from '../GlassCard/GlassCard';
import styles from './TimelineItem.module.css';

export default function TimelineItem({ item, index }) {
  const { year, title, description, icon, category } = item;
  const isEven = index % 2 === 0;

  // Alternate reveal direction based on index parity
  const revealRef = useScrollAnimation({
    animation: isEven ? 'slideLeft' : 'slideRight',
    duration: 0.8,
    start: 'top 85%',
  });

  return (
    <div
      ref={revealRef}
      className={`${styles.timelineItem} ${isEven ? styles.even : styles.odd}`}
    >
      {/* Centered Timeline Marker */}
      <div className={styles.markerContainer}>
        <div className={styles.markerLine} />
        <div className={styles.markerDot}>
          <span className={styles.markerIcon}>{icon}</span>
        </div>
      </div>

      {/* Milestone Content Card */}
      <div className={styles.contentContainer}>
        <GlassCard
          noFloat={true}
          className={styles.card}
        >
          {/* Top header details */}
          <div className={styles.cardHeader}>
            <span className={styles.year}>{year}</span>
            <span className={styles.category}>{category}</span>
          </div>

          {/* Title and message */}
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.description}>{description}</p>
        </GlassCard>
      </div>
    </div>
  );
}
