import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

/**
 * useScrollAnimation
 * Registers a ScrollTrigger-powered reveal animation on the returned ref.
 * Supports multiple animation presets and optional staggered child targeting.
 * Respects prefers-reduced-motion.
 *
 * @param {Object} options
 * @param {'fadeUp'|'fadeIn'|'slideLeft'|'slideRight'|'scaleUp'} options.animation - Preset name. Default 'fadeUp'.
 * @param {number}  options.duration      - Tween duration in seconds. Default 0.8.
 * @param {number}  options.delay         - Delay before animation starts. Default 0.
 * @param {string}  options.start         - ScrollTrigger start position. Default 'top 85%'.
 * @param {number}  options.stagger       - Stagger between children (seconds). Default 0.
 * @param {string|null} options.childSelector - CSS selector to target children instead of the ref itself. Default null.
 * @returns {React.RefObject} ref to attach to the trigger/target element.
 */
export function useScrollAnimation(options = {}) {
  const ref = useRef(null);
  const {
    animation = 'fadeUp',
    duration = 0.8,
    delay = 0,
    start = 'top 85%',
    stagger = 0,
    childSelector = null
  } = options;

  // Animation preset definitions (gsap.from values)
  const presets = {
    fadeUp:     { y: 40, opacity: 0 },
    fadeIn:     { opacity: 0 },
    slideLeft:  { x: -60, opacity: 0 },
    slideRight: { x: 60, opacity: 0 },
    scaleUp:    { scale: 0.9, opacity: 0 }
  };

  useGSAP(() => {
    if (!ref.current) return;

    // Respect reduced-motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = childSelector
      ? ref.current.querySelectorAll(childSelector)
      : ref.current;

    const fromVars = presets[animation] || presets.fadeUp;

    gsap.from(targets, {
      ...fromVars,
      duration,
      delay,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: 'play none none reverse'
      }
    });
  }, { dependencies: [animation, duration, delay, start] });

  return ref;
}
