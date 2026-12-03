import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Register ScrollTrigger plugin at module level
gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

/**
 * Initializes Lenis smooth scrolling and integrates it with GSAP's ScrollTrigger.
 * Returns a cleanup function.
 */
export const initSmoothScroll = () => {
  if (typeof window === 'undefined') return () => {};

  // Check reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  // Initialize Lenis
  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    gestureOrientation: 'vertical',
    smoothWheel: true,
  });

  // Connect Lenis to GSAP ScrollTrigger
  lenisInstance.on('scroll', ScrollTrigger.update);

  const tickerCallback = (time) => {
    lenisInstance.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);

  // Return cleanup function
  return () => {
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
    gsap.ticker.remove(tickerCallback);
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
};

/**
 * Creates a subtle, infinite floating (y-axis oscillation) tween.
 */
export const createFloatTween = (element, { intensity = 6, duration = 6, delay = 0 } = {}) => {
  if (!element) return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  return gsap.to(element, {
    y: -intensity,
    duration: duration / 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: delay,
  });
};

/**
 * Creates a ScrollTrigger-powered reveal animation for standard components.
 */
export const createRevealAnimation = (elements, { y = 40, duration = 0.8, stagger = 0.1, start = 'top 85%' } = {}) => {
  if (!elements) return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.set(elements, { opacity: 1, y: 0 });
    return null;
  }

  return gsap.from(elements, {
    opacity: 0,
    y: y,
    duration: duration,
    stagger: stagger,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: Array.isArray(elements) ? elements[0] : elements,
      start: start,
      toggleActions: 'play none none reverse',
    },
  });
};

/**
 * Performs character-by-character stagger text reveal by splitting the text into spans.
 */
export const createTextReveal = (element, { stagger = 0.03, duration = 0.6 } = {}) => {
  if (!element) return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  const text = element.textContent.trim();
  element.innerHTML = '';

  // Split into character spans while preserving words and spaces
  const words = text.split(' ');
  words.forEach((word, wordIdx) => {
    const wordSpan = document.createElement('span');
    wordSpan.style.display = 'inline-block';
    wordSpan.style.whiteSpace = 'nowrap';

    word.split('').forEach((char) => {
      const charSpan = document.createElement('span');
      charSpan.textContent = char;
      charSpan.style.display = 'inline-block';
      charSpan.style.opacity = '0';
      charSpan.style.transform = 'translateY(30px)';
      wordSpan.appendChild(charSpan);
    });

    element.appendChild(wordSpan);

    // Add spaces between words
    if (wordIdx < words.length - 1) {
      const space = document.createTextNode(' ');
      element.appendChild(space);
    }
  });

  const chars = element.querySelectorAll('span > span');

  return gsap.to(chars, {
    opacity: 1,
    y: 0,
    duration: duration,
    stagger: stagger,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
};

/**
 * Creates scroll-based parallax offsets on elements.
 */
export const createParallax = (element, { speed = 0.5, start = 'top bottom', end = 'bottom top' } = {}) => {
  if (!element) return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  const yVal = speed * 100;

  return gsap.fromTo(
    element,
    { y: -yVal },
    {
      y: yVal,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: start,
        end: end,
        scrub: true,
      },
    }
  );
};

/**
 * Kills all active ScrollTrigger instances.
 */
export const cleanupAnimations = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};
