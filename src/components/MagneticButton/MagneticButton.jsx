import { useMagneticEffect } from '../../hooks/useMagneticEffect';
import styles from './MagneticButton.module.css';

export default function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary', // 'primary', 'outline', 'ghost'
  size = 'md',        // 'sm', 'md', 'lg'
  className = '',
  strength = 0.35,
  ...props
}) {
  // Leverage the custom hook for magnetic tracking
  const { ref, handleMouseMove, handleMouseLeave } = useMagneticEffect(strength);

  const btnClasses = [
    styles.button,
    styles[variant],
    styles[size],
    className
  ].join(' ');

  const content = (
    <span className={styles.innerSpan}>
      {children}
    </span>
  );

  if (href) {
    // Check if external link
    const isExternal = href.startsWith('http') || href.startsWith('//');
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={btnClasses}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={btnClasses}
      {...props}
    >
      {content}
    </button>
  );
}
