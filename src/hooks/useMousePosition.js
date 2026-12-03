import { useState, useEffect, useRef } from 'react';

/**
 * useMousePosition
 * Tracks the mouse position normalized to a -1 to 1 range on both axes,
 * with configurable lerp (linear interpolation) smoothing for silky movement.
 * Returns { x, y, isHoverDevice }.
 *
 * @param {number} smoothing - Lerp factor (0–1). Lower = smoother/slower. Default 0.1.
 */
export function useMousePosition(smoothing = 0.1) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  // Check if device supports hover (not touch-only)
  const isHoverDevice = typeof window !== 'undefined'
    ? window.matchMedia('(hover: hover)').matches
    : false;

  useEffect(() => {
    if (!isHoverDevice) return;

    const handleMouseMove = (e) => {
      target.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,   // -1 to 1
        y: (e.clientY / window.innerHeight) * 2 - 1    // -1 to 1
      };
    };

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * smoothing;
      current.current.y += (target.current.y - current.current.y) * smoothing;
      setPosition({ x: current.current.x, y: current.current.y });
      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [smoothing, isHoverDevice]);

  return { ...position, isHoverDevice };
}
