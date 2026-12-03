import { ecosystem } from '../../data/portfolio';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import GlassCard from '../../components/GlassCard/GlassCard';
import styles from './Ecosystem.module.css';

export default function Ecosystem() {
  // Use scroll animation for the grid container to trigger staggered reveal
  const containerRef = useScrollAnimation({
    animation: 'fadeIn',
    duration: 1,
    start: 'top 80%',
    stagger: 0.2,
    childSelector: `.${styles.column}`
  });

  return (
    <section id="ecosystem" className="section">
      <div className="container">
        {/* Title Heading */}
        <SectionHeading
          title="Core Ecosystem"
          subtitle="Where Security Meets Creativity"
          align="center"
        />

        {/* Dual Pillar Grid */}
        <div ref={containerRef} className={styles.grid}>
          {ecosystem.map((pillar, idx) => (
            <div
              key={pillar.id}
              className={`${styles.column} ${idx === 0 ? styles.slideFromLeft : styles.slideFromRight}`}
            >
              <GlassCard
                floatIntensity={8}
                floatDuration={6 + idx * 2}
                tiltIntensity={6}
                className={styles.card}
              >
                {/* Large Graphic Indicator Icon */}
                <div className={styles.iconWrapper} style={{ '--accent-color': pillar.id === 'security' ? 'var(--accent)' : '#ff007f' }}>
                  <span className={styles.icon}>{pillar.icon}</span>
                </div>

                {/* Subtitle Side Tracker */}
                <span className={styles.sideLabel}>{pillar.subtitle}</span>

                {/* Pillar Header */}
                <h3 className={styles.title}>{pillar.title}</h3>
                
                {/* Description */}
                <p className={styles.description}>{pillar.description}</p>

                {/* Technical Skills Pills */}
                <div className={styles.skillsWrapper}>
                  <h4 className={styles.skillsHeading}>Core Competencies</h4>
                  <div className={styles.skillsGrid}>
                    {pillar.skills.map((skill) => (
                      <span key={skill} className={styles.skillTag}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
