import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import avatarImg from '../../assets/avatar.jpg';
import styles from './InteractiveCharacter.module.css';

export default function InteractiveCharacter() {
  const cardRef = useRef(null);
  const coreRef = useRef(null);
  const [terminalText, setTerminalText] = useState('SYSTEM: ONLINE (0.0G)');
  const [activePreset, setActivePreset] = useState(0);
  const [isHyper, setIsHyper] = useState(false);

  const presets = [
    'iSyphor: Stealth mode activated.',
    'SECURITY: Threat vectors analyzed. 0 vulnerabilities found.',
    'IEEE: Global networking node linked.',
    'ACET: Cyber intelligence hub synced.',
    'ANTIGRAVITY: Core frequency set to 432Hz.',
    'SYSTEM: Thrusters initialized.'
  ];

  // Mouse tilt animation in 3D
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; //x position within the element.
    const y = e.clientY - rect.top;  //y position within the element.
    
    // Calculate normalized coordinates (-0.5 to 0.5)
    const normX = (x / rect.width) - 0.5;
    const normY = (y / rect.height) - 0.5;
    
    // Tilt settings (maximum 15 degrees)
    const rotateY = normX * 25; 
    const rotateX = -normY * 25; 

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      x: normX * 15,
      y: normY * 15,
      duration: 0.5,
      ease: 'power3.out',
      transformPerspective: 1000
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.6)'
    });
  };

  const handleCoreClick = (e) => {
    e.stopPropagation();
    
    // Cycle terminal presets
    const nextPreset = (activePreset + 1) % presets.length;
    setActivePreset(nextPreset);
    setTerminalText(presets[activePreset]);

    // Animate Core Pulse scale
    gsap.fromTo(coreRef.current, 
      { scale: 1, boxShadow: '0 0 15px var(--accent)' },
      { scale: 1.4, boxShadow: '0 0 40px #00ffdf, 0 0 70px #00ffdf', duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }
    );

    // Flash screen/body with cyber-tint
    const flashEl = document.createElement('div');
    flashEl.className = styles.flash;
    document.body.appendChild(flashEl);
    gsap.to(flashEl, {
      opacity: 0.15,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => flashEl.remove()
    });

    // Custom Event for Particles Burst
    const burstEvent = new CustomEvent('particle-burst', {
      detail: {
        x: e.clientX,
        y: e.clientY,
        color: isHyper ? '#ff0055' : '#00e5cc'
      }
    });
    window.dispatchEvent(burstEvent);

    // Toggle Hyper gravity every 3 clicks
    if (nextPreset === 0) {
      const hyperEvent = new CustomEvent('toggle-hypergravity');
      window.dispatchEvent(hyperEvent);
      setIsHyper(!isHyper);
      setTerminalText(isHyper ? 'GRAVITY: RESTORED TO NORMAL' : 'WARNING: ANTI-GRAVITY MAX AMPLITUDE!');
    }
  };

  return (
    <div className={styles.perspective}>
      {/* Interactive Speech / Output Terminal Bubble */}
      <div className={styles.terminalContainer}>
        <div className={styles.terminalDot} />
        <span className={styles.terminalMessage}>{terminalText}</span>
      </div>

      <div 
        ref={cardRef}
        className={styles.card}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Shimmer overlay */}
        <div className={styles.shimmer} />

        {/* Character Portrait Background Card */}
        <div className={styles.characterFrame}>
          <img 
            src={avatarImg} 
            alt="Praveen Kumar" 
            className={styles.characterImg} 
          />
        </div>

        {/* Outer Glow Borders */}
        <div className={styles.glowBorder} />

        {/* Interactive glowing Arc Reactor positioned perfectly over the vector's ring */}
        <button
          ref={coreRef}
          onClick={handleCoreClick}
          className={`${styles.reactorCore} ${isHyper ? styles.hyperMode : ''}`}
          aria-label="Toggle Arc Reactor / Gravity Core"
        >
          <div className={styles.innerCore} />
          <div className={styles.spinningRing} />
        </button>
      </div>
    </div>
  );
}
