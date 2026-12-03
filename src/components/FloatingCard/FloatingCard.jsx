import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import styles from './FloatingCard.module.css';

export default function FloatingCard({
  children,
  className = '',
  floatIntensity = 6,
  floatDuration = 6,
  tiltIntensity = 10,
}) {
  const cardRef = useRef(null);
  const [randomDelay] = useState(() => Math.random() * -10); // Negative delay starts animation immediately at a random phase
  const [isHoverDevice, setIsHoverDevice] = useState(false);

  // Check if device supports hover (e.g. desktop mouse)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover)');
    setIsHoverDevice(mediaQuery.matches);
    
    const handler = (e) => setIsHoverDevice(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const handleMouseMove = (e) => {
    if (!isHoverDevice || !cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    
    // Relative coordinates within the card (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    // Apply 3D rotation using GSAP for smooth interpolation
    gsap.to(el, {
      rotateY: x * tiltIntensity,
      rotateX: -y * tiltIntensity,
      transformPerspective: 1000,
      ease: 'power1.out',
      duration: 0.3,
      overwrite: 'auto',
    });
  };

  const handleMouseLeave = () => {
    if (!isHoverDevice || !cardRef.current) return;

    // Reset rotation smoothly on leave
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      ease: 'power3.out',
      duration: 0.6,
      overwrite: 'auto',
    });
  };

  // Define inline float animation variables
  const floatStyle = {
    '--float-intensity': `${floatIntensity}px`,
    '--float-duration': `${floatDuration}s`,
    '--float-delay': `${randomDelay}s`,
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.cardWrapper} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={floatStyle}
    >
      {children}
    </div>
  );
}
