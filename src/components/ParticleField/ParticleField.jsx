import { useEffect, useRef, useState } from 'react';
import styles from './ParticleField.module.css';

export default function ParticleField() {
  const canvasRef = useRef(null);
  const requestRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Respect reduced-motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles = [];
    let isHyperGravity = false;
    const particleCount = isMobile ? 15 : 60;
    const maxDistance = 100; // Radius of mouse repulsion

    // Fit canvas to display size
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle representation class
    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        // If starting, distribute on Y; else spawn at bottom
        this.y = init ? Math.random() * canvas.height : canvas.height + 10;
        this.size = Math.random() * 2 + 1; // 1px to 3px
        this.speedY = isHyperGravity
          ? -(Math.random() * 3 + 1.5) // Much faster drift in hyper mode
          : -(Math.random() * 0.4 + 0.1); // Slow upward float
        this.speedX = Math.random() * 0.2 - 0.1; // Gentle sway
        this.opacity = Math.random() * 0.25 + 0.1; // Low opacity
        this.angle = Math.random() * Math.PI * 2;
        this.spin = Math.random() * 0.02 - 0.01;
        this.isBurst = false;
        this.decay = 0;
        this.color = isHyperGravity ? 'rgba(255, 0, 85, ' : 'rgba(0, 229, 204, ';
      }

      update() {
        if (this.isBurst) {
          // Bursts explode radially and shrink/fade
          this.x += this.speedX;
          this.y += this.speedY;
          this.opacity -= this.decay;
          this.size = Math.max(0.1, this.size - 0.06);
        } else {
          // Horizontal oscillation wave
          this.angle += this.spin;
          this.x += this.speedX + Math.sin(this.angle) * 0.05;
          this.y += this.speedY;

          // Interaction with mouse position
          const dx = mouseRef.current.x - this.x;
          const dy = mouseRef.current.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const force = (maxDistance - dist) / maxDistance;
            // Vector direction pointing away from cursor
            const angle = Math.atan2(dy, dx);
            this.x -= Math.cos(angle) * force * 1.5;
            this.y -= Math.sin(angle) * force * 1.5;
          }

          // Recirculate if particle drifts off the top of screen
          if (this.y < -10) {
            this.reset(false);
          }

          // Recirculate if particle drifts too far left/right
          if (this.x < -10) this.x = canvas.width + 10;
          if (this.x > canvas.width + 10) this.x = -10;
        }
      }

      draw() {
        if (this.isBurst && this.opacity <= 0) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `${this.color}${this.opacity})`;
        ctx.fill();
      }
    }

    // Populate particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Clean up dead burst particles to maintain performance
      particles = particles.filter(p => !p.isBurst || p.opacity > 0);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    // Custom Event Triggers
    const handleParticleBurst = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.detail.x - rect.left;
      const clickY = e.detail.y - rect.top;
      const colStr = e.detail.color === '#ff0055' ? 'rgba(255, 0, 85, ' : 'rgba(0, 229, 204, ';

      // Generate 35 high-velocity burst particles at click target
      for (let i = 0; i < 35; i++) {
        const p = new Particle();
        p.x = clickX;
        p.y = clickY;
        p.size = Math.random() * 4 + 1.5;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4.5 + 1.5;
        p.speedX = Math.cos(angle) * speed;
        p.speedY = Math.sin(angle) * speed;
        p.color = colStr;
        p.opacity = 1;
        p.decay = Math.random() * 0.02 + 0.015;
        p.isBurst = true;
        particles.push(p);
      }
    };

    const handleHyperGravityToggle = () => {
      isHyperGravity = !isHyperGravity;
      // Remap normal particles immediately
      particles.forEach((p) => {
        if (!p.isBurst) {
          p.speedY = isHyperGravity
            ? -(Math.random() * 3 + 1.5)
            : -(Math.random() * 0.4 + 0.1);
          p.color = isHyperGravity ? 'rgba(255, 0, 85, ' : 'rgba(0, 229, 204, ';
        }
      });
    };

    // Track mouse events relative to container scope
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('particle-burst', handleParticleBurst);
    window.addEventListener('toggle-hypergravity', handleHyperGravityToggle);

    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('particle-burst', handleParticleBurst);
      window.removeEventListener('toggle-hypergravity', handleHyperGravityToggle);
    };
  }, [isMobile]);

  return (
    <canvas ref={canvasRef} className={styles.canvas} />
  );
}
