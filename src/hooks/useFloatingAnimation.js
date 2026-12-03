import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

/**
 * useFloatingAnimation
 * Applies a gentle, infinite floating (up/down) animation to the returned ref
 * using GSAP's yoyo + repeat. Respects prefers-reduced-motion.
 *
 * @param {Object} options
 * @param {number} options.intensity - Pixels to float upward. Default 6.
 * @param {number} options.duration  - Full cycle duration in seconds. Default 6.
 * @param {number} options.delay     - Initial delay in seconds. Default 0.
 * @param {boolean} options.enabled  - Toggle the animation on/off. Default true.
 * @returns {React.RefObject} ref to attach to the target element.
 */
export function useFloatingAnimation(options = {}) {
  const ref = useRef(null);
  const { intensity = 6, duration = 6, delay = 0, enabled = true } = options;

  useGSAP(() => {
    if (!ref.current || !enabled) return;

    // Respect reduced-motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.to(ref.current, {
      y: -intensity,
      duration: duration / 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: delay
    });
  }, { dependencies: [intensity, duration, delay, enabled] });

  return ref;
}
