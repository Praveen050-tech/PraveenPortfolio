import { useRef, useCallback } from 'react';
import gsap from 'gsap';

/**
 * useMagneticEffect
 * Creates a magnetic cursor-follow effect — the element subtly pulls toward
 * the cursor on hover and snaps back with an elastic ease on leave.
 *
 * Usage:
 *   const { ref, handleMouseMove, handleMouseLeave } = useMagneticEffect(0.3);
 *   <button ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
 *
 * @param {number} strength - Pull intensity (0–1). Default 0.3.
 * @returns {{ ref: React.RefObject, handleMouseMove: Function, handleMouseLeave: Function }}
 */
export function useMagneticEffect(strength = 0.3) {
  const ref = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(ref.current, {
      x: x * strength,
      y: y * strength,
      duration: 0.4,
      ease: 'power2.out'
    });
  }, [strength]);

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)'
    });
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}
