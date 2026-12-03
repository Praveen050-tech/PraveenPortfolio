import { useState } from 'react';
import { projects } from '../../data/portfolio';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import styles from './Projects.module.css';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  // Trigger reveal animation for the whole grid
  const gridRef = useScrollAnimation({
    animation: 'fadeUp',
    duration: 0.8,
    stagger: 0.15,
    start: 'top 80%',
    childSelector: `.${styles.cardItem}`
  });

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  // Filter projects by category
  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section Header */}
        <SectionHeading
          title="Selected Work"
          subtitle="Projects & Ventures"
          align="center"
        />

        {/* Filter Navigation Tabs */}
        <div className={styles.filterBar}>
          {['all', 'tech', 'creative'].map((filter) => (
            <button
              key={filter}
              className={`${styles.filterBtn} ${activeFilter === filter ? styles.active : ''}`}
              onClick={() => handleFilterChange(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div ref={gridRef} className={styles.grid}>
          {filteredProjects.map((project, idx) => (
            <div key={project.id} className={styles.cardItem}>
              <ProjectCard project={project} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
