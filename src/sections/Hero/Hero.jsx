import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { personalInfo } from '../../data/portfolio';
import { useMousePosition } from '../../hooks/useMousePosition';
import ParticleField from '../../components/ParticleField/ParticleField';
import MagneticButton from '../../components/MagneticButton/MagneticButton';
import InteractiveCharacter from '../../components/InteractiveCharacter/InteractiveCharacter';
import styles from './Hero.module.css';

export default function Hero() {
  const containerRef = useRef(null);
  const nameRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);
  const shapesRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const charColRef = useRef(null);

  // Absolute shapes refs for mouse parallax
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const diamondRef = useRef(null);

  // Monitor mouse positions normalized to -1..1 range
  const { x: mouseX, y: mouseY, isHoverDevice } = useMousePosition(0.08);

  // Entrance animations sequence via useGSAP
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const tl = gsap.timeline();

    // 1. Stagger letters/parts of the name
    tl.from(nameRef.current.children, {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power4.out',
    });

    // 2. Fade in tagline and CTA buttons
    tl.from([taglineRef.current, ctaRef.current], {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.4');

    // 3. Fade in 3D Character Column
    tl.from(charColRef.current, {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power2.out'
    }, '-=0.5');

    // 4. Fade in floating background shapes
    tl.from(shapesRef.current.children, {
      opacity: 0,
      scale: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'back.out(1.7)',
    }, '-=0.6');

    // 5. Fade in scroll down indicator
    tl.from(scrollIndicatorRef.current, {
      opacity: 0,
      y: -10,
      duration: 0.6,
      ease: 'power2.out',
    }, '-=0.2');
  }, { scope: containerRef });

  // Calculate mouse-parallax styles if hover is active
  const ringStyle = isHoverDevice ? {
    transform: `translate3d(${mouseX * 0.03 * 100}px, ${mouseY * 0.03 * 100}px, 0)`
  } : {};

  const dotStyle = isHoverDevice ? {
    transform: `translate3d(${mouseX * 0.12 * 100}px, ${mouseY * 0.12 * 100}px, 0)`
  } : {};

  const diamondStyle = isHoverDevice ? {
    transform: `translate3d(${mouseX * 0.07 * 100}px, ${mouseY * 0.07 * 100}px, 0) rotate(45deg)`
  } : { transform: 'rotate(45deg)' };

  const handleScrollClick = () => {
    const ecoSection = document.getElementById('ecosystem');
    if (ecoSection) {
      ecoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" ref={containerRef} className={styles.heroSection}>
      {/* Background Interactive Particles */}
      <ParticleField />

      {/* Floating Geometric Shapes Container */}
      <div ref={shapesRef} className={styles.shapesContainer}>
        {/* Ring */}
        <div ref={ringRef} className={styles.ring} style={ringStyle} />
        {/* Dot */}
        <div ref={dotRef} className={styles.dot} style={dotStyle} />
        {/* Diamond */}
        <div ref={diamondRef} className={styles.diamond} style={diamondStyle} />
      </div>

      <div className={styles.content}>
        {/* Left Column: Greeting and Info */}
        <div className={styles.leftCol}>
          {/* Large Name Display */}
          <h1 ref={nameRef} className={styles.name}>
            <span className={styles.firstName}>{personalInfo.firstName}</span>
            <span className={styles.lastName}>
              <span>{personalInfo.lastName.charAt(0)}</span>
              {personalInfo.lastName.slice(1)}
            </span>
          </h1>

          {/* Tagline */}
          <p ref={taglineRef} className={styles.tagline}>
            {personalInfo.tagline}
          </p>

          {/* Call to action */}
          <div ref={ctaRef} className={styles.ctaContainer}>
            <MagneticButton href="#ecosystem" variant="primary" size="lg">
              Explore Ecosystem
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline" size="lg">
              Get in Touch
            </MagneticButton>
          </div>
        </div>

        {/* Right Column: 3D Interactive Character */}
        <div ref={charColRef} className={styles.rightCol}>
          <InteractiveCharacter />
        </div>
      </div>

      {/* Scroll Down Chevron Link */}
      <button
        ref={scrollIndicatorRef}
        className={styles.scrollIndicator}
        onClick={handleScrollClick}
        aria-label="Scroll down to ecosystem"
      >
        <span className={styles.scrollText}>Scroll to orbit</span>
        <svg
          className={styles.chevron}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </button>
    </section>
  );
}
