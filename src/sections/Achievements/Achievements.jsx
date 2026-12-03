import { achievements } from '../../data/portfolio';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import TimelineItem from '../../components/TimelineItem/TimelineItem';
import styles from './Achievements.module.css';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        {/* Section Heading */}
        <SectionHeading
          title="The Journey"
          subtitle="Milestones & Achievements"
          align="center"
        />

        {/* Timeline Layout */}
        <div className={`${styles.timelineContainer} timeline-container`}>
          {achievements.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
