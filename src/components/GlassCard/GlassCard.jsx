import FloatingCard from '../FloatingCard/FloatingCard';
import styles from './GlassCard.module.css';

export default function GlassCard({
  children,
  className = '',
  noFloat = false,
  floatIntensity = 6,
  floatDuration = 6,
  tiltIntensity = 8,
}) {
  const cardContent = (
    <div className={`${styles.glassCard} ${className}`}>
      {/* Inner reflection shine effect */}
      <div className={styles.shine} />
      {/* Actual card content */}
      <div className={styles.innerContent}>
        {children}
      </div>
    </div>
  );

  if (noFloat) {
    return cardContent;
  }

  return (
    <FloatingCard
      floatIntensity={floatIntensity}
      floatDuration={floatDuration}
      tiltIntensity={tiltIntensity}
      className={className}
    >
      {cardContent}
    </FloatingCard>
  );
}
