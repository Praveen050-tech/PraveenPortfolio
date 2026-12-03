import { createContext, Fragment, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { animate, AnimatePresence, domAnimation, LazyMotion, m, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTrack } from '../../context/TrackContext';
import { SHARED_PROFILE, TRACK_DATA } from '../../data/trackData';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const EASE = [0.16, 1, 0.3, 1];

const DEFAULT_MOTION = {
  delays: { nav: 0, first: 0.05, last: 0.18, portrait: 0.3, book: 0.45, pad: 0.55, intro: 0.65, socials: 0.9 },
  letterStagger: 0.045,
  depth: { portrait: 14, first: 6, last: 9 },
  letter: { perCharacter: 0.055, pauseAfterPunctuation: 0.28, beforeSeal: 1.2, press: 0.7, sealHold: 3.6 },
  bookTilt: 14,
  bookOpen: 34,
  bookCycle: 3.5,
  spotlight: { radius: 145, readyAfter: 1.2 },
  cursor: { dot: 10, ring: 44, disc: 72, readLabel: 'Click' },
};

const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  composition: '(min-width: 1024px) and (min-aspect-ratio: 5/4)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};

const EliasContext = createContext(null);
const useElias = () => useContext(EliasContext);
const useReduce = () => {
  const ctx = useElias();
  const system = useReducedMotion();
  return ctx?.REDUCED ?? system;
};

const IntroContext = createContext(true);
const useIntroStarted = () => useContext(IntroContext);
const OnScreenContext = createContext(true);
const useHeroOnScreen = () => useContext(OnScreenContext);

const useMediaQuery = (query) => {
  const subscribe = useCallback(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
};

const reveal = (reduceMotion, delay, duration = 1) =>
  reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };

const AuthorInkFilters = ({ isCyber }) => (
  <svg width="0" height="0" aria-hidden focusable="false" className="absolute">
    <filter id="ea-ink-duotone" colorInterpolationFilters="sRGB">
      <feColorMatrix
        type="matrix"
        values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
      />
      <feComponentTransfer>
        <feFuncR type="table" tableValues={isCyber ? '0.035 0.05 0.063 0.965' : '0.090 0.25 1 0.965'} />
        <feFuncG type="table" tableValues={isCyber ? '0.055 0.35 0.725 0.957' : '0.078 0.215 0.333 0.957'} />
        <feFuncB type="table" tableValues={isCyber ? '0.045 0.25 0.506 0.941' : '0.071 0.195 0.000 0.941'} />
      </feComponentTransfer>
    </filter>
    <filter id="ea-ink-outline">
      <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
      <feComposite in="SourceGraphic" in2="inside" operator="out" />
    </filter>
  </svg>
);

const AuthorCoverSunrise = (props) => (
  <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
    <rect width="100" height="139" fill="#f8dccb" />
    <circle cx="50" cy="96" r="38" fill="#fbe7da" />
    <path d="M20 96a30 30 0 0 1 60 0Z" fill="#ff9f80" />
    <rect y="96" width="100" height="43" fill="#f3c7ae" />
  </svg>
);

const AuthorCoverLamp = (props) => (
  <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
    <rect width="100" height="139" fill="#d3e3d2" />
    <circle cx="70" cy="86" r="30" fill="#e6efdf" />
    <circle cx="70" cy="86" r="14" fill="#f6efd9" />
    <rect x="12" y="112" width="56" height="10" rx="1.5" fill="#8fb59a" />
    <rect x="18" y="102" width="46" height="10" rx="1.5" fill="#a9c8b1" />
    <rect x="0" y="122" width="100" height="17" fill="#bcd4bd" />
  </svg>
);

const AuthorCoverPath = (props) => (
  <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
    <rect width="100" height="139" fill="#e2daf0" />
    <circle cx="84" cy="30" r="7" fill="#f6f1fb" />
    <path
      d="M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18"
      fill="none"
      stroke="#b4a6d8"
      strokeWidth="8"
      strokeLinecap="round"
    />
  </svg>
);

const AuthorCoverDays = (props) => {
  const days = Array.from({ length: 20 }, (_, index) => ({
    x: 20 + (index % 5) * 15,
    y: 84 + Math.floor(index / 5) * 11,
    marked: index === 12,
  }));
  return (
    <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
      <rect width="100" height="139" fill="#d3e6f1" />
      {days.map((day) => (
        <circle
          key={`${day.x}-${day.y}`}
          cx={day.x}
          cy={day.y}
          r={day.marked ? 5 : 3.4}
          fill={day.marked ? '#ff9f80' : '#a3c8de'}
        />
      ))}
    </svg>
  );
};

const COVER_ART = {
  sunrise: AuthorCoverSunrise,
  lamp: AuthorCoverLamp,
  path: AuthorCoverPath,
  days: AuthorCoverDays,
};

const measureKerning = (element, text) => {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return [];
  const style = getComputedStyle(element);
  const shown = style.textTransform === 'uppercase' ? text.toUpperCase() : text;
  context.font = `${style.fontWeight} 100px ${style.fontFamily}`;
  const width = (value) => context.measureText(value).width;
  return [...shown].map((letter, index) => {
    const next = shown[index + 1];
    return next ? (width(letter + next) - width(letter) - width(next)) / 100 : 0;
  });
};

const MaskedWord = ({ text, delay, from, reverse = false }) => {
  const { MOTION } = useElias();
  const [kerning, setKerning] = useState([]);
  const wordRef = useRef(null);
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const letters = [...text];
  const offset = from === 'below' ? '105%' : '-105%';

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active && wordRef.current) setKerning(measureKerning(wordRef.current, text));
    });
    return () => {
      active = false;
    };
  }, [text]);

  return (
    <span ref={wordRef} aria-hidden className="inline-block whitespace-nowrap">
      {letters.map((letter, index) => {
        const order = reverse ? letters.length - 1 - index : index;
        return (
          <span
            key={`${letter}-${index}`}
            className="ea-letter-mask inline-block"
            style={kerning[index] ? { marginRight: `${kerning[index]}em` } : undefined}
          >
            <m.span
              className="inline-block"
              initial={{ transform: `translateY(${offset})` }}
              animate={started ? { transform: 'translateY(0%)' } : undefined}
              transition={reveal(reduceMotion, delay + order * MOTION.letterStagger, 1.05)}
            >
              {letter}
            </m.span>
          </span>
        );
      })}
    </span>
  );
};

const WRITTEN = {
  hidden: { opacity: 0, transform: 'translateY(0.45em)', clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { opacity: 1, transform: 'translateY(0em)', clipPath: 'inset(-20% -5% -35% -5%)' },
};

const AuthorIntro = () => {
  const { INTRO, MOTION } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const start = MOTION.delays.intro;

  return (
    <div className="ea-intro">
      <m.p
        className="ea-intro-roles text-ea-ink font-medium uppercase"
        initial={WRITTEN.hidden}
        animate={started ? WRITTEN.shown : undefined}
        transition={reveal(reduceMotion, start, 0.9)}
      >
        {INTRO.roles.map((role, index) => (
          <Fragment key={role}>
            {index > 0 && (
              <span aria-hidden className="text-ea-accent">
                /
              </span>
            )}
            <span>{role}</span>
          </Fragment>
        ))}
      </m.p>

      <p className="ea-intro-headline text-ea-ink font-medium">
        {INTRO.headline.map((line, index) => (
          <m.span
            key={line}
            className="block"
            initial={WRITTEN.hidden}
            animate={started ? WRITTEN.shown : undefined}
            transition={reveal(reduceMotion, start + 0.1 + index * 0.09, 1)}
          >
            {line}
          </m.span>
        ))}
      </p>

      <m.hr
        className="ea-intro-rule bg-ea-accent origin-left border-0"
        initial={{ transform: 'scaleX(0)' }}
        animate={started ? { transform: 'scaleX(1)' } : undefined}
        transition={reveal(reduceMotion, start + 0.45, 0.9)}
      />

      <m.p
        className="ea-intro-description text-ea-muted font-light"
        initial={{ opacity: 0, transform: 'translateY(10px)' }}
        animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
        transition={reveal(reduceMotion, start + 0.55, 0.9)}
      >
        {INTRO.description}
      </m.p>
    </div>
  );
};

const SocialLinks = () => {
  const { MOTION, SOCIAL_LINKS } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const enter = (step) => reveal(reduceMotion, MOTION.delays.socials + step * 0.07, 0.8);

  return (
    <ul
      aria-label="Social links"
      className="ea-socials flex flex-wrap items-center gap-3"
    >
      {SOCIAL_LINKS.map((link, index) => (
        <m.li
          key={link.label}
          initial={{ opacity: 0, transform: 'translateY(8px)' }}
          animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
          transition={enter(index)}
        >
          <a
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 font-mono text-xs font-semibold text-[#0F172A] shadow-sm transition-all hover:border-[var(--color-ea-accent)] hover:text-[var(--color-ea-accent)] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[var(--color-ea-accent)] dark:hover:text-[var(--color-ea-accent)]"
          >
            {link.label}
          </a>
        </m.li>
      ))}
    </ul>
  );
};

const pad = (value) => String(value).padStart(2, '0');

const TomorrowLetter = () => {
  const { LETTER, MOTION } = useElias();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [stage, setStage] = useState('typing');
  const waitedRef = useRef({ step: '', ms: 0 });
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();

  const timing = MOTION.letter;
  const message = LETTER.messages[index] || '';
  const shown = reduceMotion ? message : message.slice(0, typed);
  const finished = shown.length === message.length;
  const swap = reduceMotion ? { duration: 0 } : { duration: 0.65, ease: EASE };

  useEffect(() => {
    if (!started || reduceMotion || !onScreen || !message) return;

    let delay;
    let step;

    if (stage === 'typing' && typed < message.length) {
      const previous = message[typed - 1] ?? '';
      delay = timing.perCharacter + (/[,.]/.test(previous) ? timing.pauseAfterPunctuation : 0);
      step = () => setTyped((count) => count + 1);
    } else if (stage === 'typing') {
      delay = timing.beforeSeal;
      step = () => setStage('pressing');
    } else if (stage === 'pressing') {
      delay = timing.press;
      step = () => {
        setIndex((current) => (current + 1) % LETTER.messages.length);
        setTyped(0);
        setStage('typing');
      };
    }

    const key = `${index}:${stage}:${typed}`;
    const waited = waitedRef.current.step === key ? waitedRef.current.ms : 0;
    const begun = performance.now() - waited;
    const timer = window.setTimeout(step, Math.max(0, delay * 1000 - waited));

    return () => {
      waitedRef.current = { step: key, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [started, reduceMotion, onScreen, index, stage, typed, message, timing, LETTER.messages.length]);

  return (
    <m.section
      aria-label={LETTER.eyebrow}
      className="ea-pad"
      initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
      animate={started ? { clipPath: 'inset(-10% -10% 0% -10%)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.pad, 1.15)}
    >
      <div aria-hidden className="ea-pad-inner">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={`sheet-${index}`}
            className="ea-letter-sheet"
            initial={{ opacity: 0, transform: 'translateY(28px) rotate(-1.4deg)' }}
            animate={{ opacity: 1, transform: 'translateY(0px) rotate(-1.4deg)' }}
            exit={{ opacity: 0, transform: 'translateY(20px) scale(0.96) rotate(-1.4deg)' }}
            transition={swap}
          >
            <p className="ea-letter-eyebrow">{LETTER.eyebrow}</p>
            <span className={cn('ea-letter-stamp', finished && 'is-ready', stage === 'pressing' && 'is-pressed')}>
              {LETTER.stamp}
            </span>
            <p className="ea-letter-greeting">{LETTER.greeting}</p>
            <p className="ea-letter-field ea-letter-read">
              {shown}
              {stage === 'typing' && !reduceMotion && <span className="ea-letter-caret" />}
            </p>
            <p className="ea-letter-meta">
              {LETTER.counter} {pad(index + 1)} / {pad(LETTER.messages.length)}
            </p>
          </m.div>
        </AnimatePresence>
      </div>
    </m.section>
  );
};

const TURN_SPRING = { stiffness: 160, damping: 20, mass: 0.7 };
const OPEN_SPRING = { stiffness: 90, damping: 17, mass: 0.9 };
const REST = { rotateY: -24, rotateX: 6 };

const FeaturedBook = () => {
  const { BOOK_CARD, BOOKS, MOTION, NAME } = useElias();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [cycled, setCycled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const swapRef = useRef(null);
  const shownRef = useRef(null);

  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const peek = useMotionValue(0);
  const openness = useMotionValue(0);
  const springX = useSpring(pointerX, TURN_SPRING);
  const springY = useSpring(pointerY, TURN_SPRING);
  const springPeek = useSpring(peek, TURN_SPRING);
  const springOpen = useSpring(openness, OPEN_SPRING);

  const rotateY = useTransform([springX, springOpen], ([x, o]) => (REST.rotateY + x * MOTION.bookTilt) * (1 - o) + x * 3 * o);
  const rotateX = useTransform([springY, springOpen], ([y, o]) => (REST.rotateX - y * MOTION.bookTilt * 0.5) * (1 - o) - y * 2 * o);
  const shiftX = useTransform(springOpen, (value) => `${value * 50}%`);
  const scale = useTransform(springOpen, (value) => 1 + value * 0.2);
  const shadowScale = useTransform(springOpen, (value) => 1 + value * 1.1);
  const coverRotate = useTransform([springPeek, springOpen], ([p, o]) => -Math.max(p * MOTION.bookOpen, o * 178));

  const turnActive = finePointer && !reduceMotion;
  const { delays } = MOTION;
  const book = BOOKS[index];
  const CoverArt = COVER_ART[book.art] || AuthorCoverSunrise;

  const coverStyle = {
    rotateY,
    rotateX,
    x: shiftX,
    scale,
    '--ea-cover': book.colors.cover,
    '--ea-cover-type': book.colors.type,
    '--ea-spine': book.colors.spine,
  };

  const closeBook = () => {
    setOpen(false);
    openness.set(0);
  };

  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === 'Escape') closeBook();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  useEffect(() => () => swapRef.current && window.clearTimeout(swapRef.current), []);

  const handleClick = () => {
    peek.set(0);
    if (!open) {
      setOpen(true);
      if (reduceMotion) springOpen.jump(1);
      openness.set(1);
      return;
    }
    closeBook();
    if (reduceMotion) springOpen.jump(0);
    swapRef.current = window.setTimeout(
      () => {
        setCycled(true);
        setIndex((current) => (current + 1) % BOOKS.length);
      },
      reduceMotion ? 0 : 650
    );
  };

  useEffect(() => {
    if (!started || hovered || open || reduceMotion || !onScreen) return;
    const shown = shownRef.current?.index === index ? shownRef.current.ms : 0;
    const begun = performance.now() - shown;
    const timer = window.setTimeout(() => {
      setCycled(true);
      setIndex((current) => (current + 1) % BOOKS.length);
    }, Math.max(0, MOTION.bookCycle * 1000 - shown));
    return () => {
      shownRef.current = { index, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [started, hovered, open, reduceMotion, onScreen, index, BOOKS.length, MOTION.bookCycle]);

  useEffect(() => {
    shownRef.current = null;
  }, [hovered, open]);

  const handlePointerEnter = () => {
    setHovered(true);
    if (turnActive && !open) peek.set(1);
  };

  const handlePointerMove = (event) => {
    if (!turnActive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
    peek.set(0);
  };

  return (
    <figure className="ea-book">
      <m.button
        type="button"
        aria-expanded={open}
        aria-label={`${open ? BOOK_CARD.close : BOOK_CARD.open} ${book.title}`}
        className="ea-book-frame block w-full overflow-hidden"
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={started ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={reveal(reduceMotion, delays.book, 1.05)}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      >
        <span aria-hidden className="ea-book-stage">
          <m.span className="ea-book-shadow" style={{ scaleX: shadowScale }} />
          <AnimatePresence initial={false}>
            <m.span
              key={index}
              className="ea-book-slot"
              initial={{ transform: 'translateX(100%)' }}
              animate={{ transform: 'translateX(0%)' }}
              exit={{ transform: 'translateX(-100%)' }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              <m.span
                className="ea-book-3d"
                style={coverStyle}
                initial={cycled ? false : { y: '18%', opacity: 0 }}
                animate={started ? { y: '0%', opacity: 1 } : undefined}
                transition={reveal(reduceMotion, delays.book + 0.35, 1.1)}
              >
                <span className="ea-book-back" />
                <span className="ea-book-edge" />
                <span className="ea-book-spine">
                  <span>{book.title}</span>
                </span>
                <span className="ea-book-page">
                  <span className="ea-book-page-text">{book.text}</span>
                  <span className="ea-book-folio">{BOOK_CARD.folio}</span>
                </span>
                <span className="ea-book-hinge">
                  <m.span className="ea-book-cover" style={{ rotateY: coverRotate }}>
                    <span className="ea-book-cover-front">
                      <CoverArt className="ea-book-art" />
                      <span className="ea-book-title font-ea-display">
                        {book.coverLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                      <span className="ea-book-byline">
                        <span>{`${NAME.first} ${NAME.last}`.trim()}</span>
                      </span>
                    </span>
                    <span className="ea-book-cover-inside">
                      <span className="ea-book-page-chapter">{book.chapter}</span>
                      <span className="ea-book-inside-title font-ea-display">{book.chapterTitle}</span>
                    </span>
                  </m.span>
                </span>
              </m.span>
            </m.span>
          </AnimatePresence>
        </span>
      </m.button>

      <figcaption className="ea-book-caption flex items-center gap-3">
        <m.span
          className="ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap"
          initial={{ opacity: 0, transform: 'translateX(-12px)' }}
          animate={started ? { opacity: 1, transform: 'translateX(0px)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.45, 0.8)}
        >
          <span className="block">{book.label}</span>
        </m.span>
        <m.span
          className="ea-book-topics text-ea-muted text-[13px] whitespace-nowrap"
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.6, 0.8)}
        >
          {book.topics.map((topic, position) => (
            <Fragment key={topic}>
              {position > 0 && (
                <span aria-hidden className="text-ea-accent">
                  {' / '}
                </span>
              )}
              {topic}
            </Fragment>
          ))}
        </m.span>
        <a
          href={BOOK_CARD.href}
          aria-label={`Read about ${book.title}`}
          className="ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2"
        >
          <span className="ea-cta-mark ea-cta-diagonal">
            <ArrowUpRight aria-hidden className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2} />
            <ArrowUpRight aria-hidden className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2} />
          </span>
        </a>
      </figcaption>
    </figure>
  );
};

const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 };
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 };

const BLOCK_CSS = `
.ea-hero {
  --color-ea-page: transparent;
  --color-ea-ink: #0f172a;
  --color-ea-muted: #475569;
  --color-ea-paper: rgba(241, 245, 249, 0.8);
  --font-ea-display: 'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-sans: 'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-mono: 'JetBrains Mono', ui-monospace, monospace;
  --ea-gutter: 16px;
  --ea-w: min(100cqw - 2 * var(--ea-gutter), 1440px);
  container-type: inline-size;
  min-height: 100svh;
  overflow: clip;
}
.dark .ea-hero {
  --color-ea-ink: #f8fafc;
  --color-ea-muted: #94a3b8;
  --color-ea-paper: rgba(15, 23, 42, 0.72);
}
@media (min-width: 640px) { .ea-hero { --ea-gutter: 24px; } }
@media (min-width: 1024px) { .ea-hero { --ea-gutter: 48px; } }
.ea-wrap { width: var(--ea-w); margin-inline: auto; }
.text-ea-ink { color: var(--color-ea-ink); }
.text-ea-muted { color: var(--color-ea-muted); }
.text-ea-accent { color: var(--color-ea-accent); }
.bg-ea-accent { background-color: var(--color-ea-accent); }
.font-ea-display { font-family: var(--font-ea-display); }
.font-ea-sans { font-family: var(--font-ea-sans); }
.font-ea-mono { font-family: var(--font-ea-mono); }

.ea-stage { padding-block: 88px 40px; }
.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: 'figure' 'intro' 'pad' 'book' 'socials';
  row-gap: 32px;
}
.ea-figure { grid-area: figure; position: relative; container-type: inline-size; }
.ea-layer { display: contents; }
.ea-ink-first { color: var(--color-ea-accent); filter: url(#ea-ink-outline); }
.ea-ink-last { color: var(--color-ea-ink); filter: url(#ea-ink-outline); }
.ea-name { position: relative; display: flex; flex-direction: column; line-height: 0.85; --ea-mask-top: 0.015em; --ea-mask-bottom: 0.015em; }
.ea-name-first, .ea-name-last { letter-spacing: 0.02em; }
.ea-letter-mask { clip-path: inset(var(--ea-mask-top) -0.25em var(--ea-mask-bottom) -0.25em); }
.ea-name-first { font-size: 20cqw; margin-left: -0.03em; }
.ea-name-last { align-self: flex-end; font-size: 18cqw; margin-right: -0.03em; }
.ea-intro { grid-area: intro; }
.ea-intro-roles { display: flex; flex-wrap: wrap; gap: 0.75em; font-size: 11px; letter-spacing: 0.2em; margin-bottom: 14px; }
.ea-intro-headline { font-size: 24px; line-height: 1.14; letter-spacing: -0.01em; margin-bottom: 20px; }
.ea-intro-rule { width: 52px; height: 2px; margin-bottom: 20px; }
.ea-intro-description { max-width: 280px; font-size: 15px; line-height: 1.55; }
.ea-book { grid-area: book; }
.ea-book-frame { position: relative; aspect-ratio: 324 / 207; border-radius: 10px; background: var(--color-ea-paper); container-type: size; border: 1px solid rgba(148,163,184,0.2); }
.ea-book-caption { margin-top: 12px; }
.ea-socials { grid-area: socials; }
.ea-pad { grid-area: pad; position: relative; }
.ea-pad-inner { display: flex; flex-direction: column; height: 100%; min-height: 210px; }
.ea-letter-sheet { position: relative; display: flex; flex: 1; flex-direction: column; padding: 24px 22px 18px; border-radius: 6px; background: #fbf9f5; box-shadow: 0 18px 40px -18px rgb(23 20 18 / 0.45); }
.ea-letter-eyebrow { padding-right: 64px; color: #77716e; font-size: 11px; font-weight: 600; letter-spacing: 0.24em; text-transform: uppercase; }
.ea-letter-stamp { position: absolute; top: 14px; right: 14px; display: grid; place-items: center; width: 70px; height: 70px; border: 2px solid var(--color-ea-accent); border-radius: 50%; color: var(--color-ea-accent); font-size: 10px; font-weight: 700; text-align: center; letter-spacing: 0.14em; text-transform: uppercase; transform: rotate(12deg); opacity: 0.35; transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s, color 0.3s, opacity 0.4s; }
.ea-letter-stamp.is-ready { opacity: 1; }
.ea-letter-stamp.is-pressed { background: var(--color-ea-accent); color: #fff; transform: rotate(0deg) scale(0.86); }
.ea-letter-greeting { margin-top: 18px; color: #171412; font-family: var(--font-ea-mono); font-size: 15px; }
.ea-letter-field { flex: 1; margin-top: 6px; color: #171412; font-family: var(--font-ea-mono); font-size: 15px; line-height: 1.65; white-space: pre-wrap; }
.ea-letter-caret { display: inline-block; width: 0.55em; height: 1.1em; margin-left: 2px; background: var(--color-ea-accent); vertical-align: -0.2em; animation: ea-caret 1s steps(2, jump-none) infinite; }
@keyframes ea-caret { 50% { opacity: 0; } }
.ea-letter-meta { margin-top: auto; color: #77716e; font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; }

@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .ea-hero { display: grid; grid-template-rows: 1fr; }
  .ea-stage { position: relative; min-height: 100svh; padding: 0; }
  .ea-canvas {
    --ea-u: max(min(100cqw / 1280, (100cqh - 40px) / 680), 100cqw / 1600);
    --ea-top: 84px;
    --ea-last-top: calc(var(--ea-top) + 245 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 395 * var(--ea-u));
    position: absolute; inset: 0; display: block; container-type: size;
  }
  .ea-figure { display: contents; }
  .ea-layer { position: absolute; inset: 0; display: block; pointer-events: none; }
  .ea-layer-name { z-index: 0; }
  .ea-layer-portrait { z-index: 2; }
  .ea-ink-portrait { filter: url(#ea-ink-duotone); }
  .ea-portrait-card {
    position: absolute;
    bottom: 0;
    left: calc(175 * var(--ea-u));
    width: calc(520 * var(--ea-u));
    height: calc(780 * var(--ea-u));
    overflow: hidden;
    border-radius: 0;
    border: none;
    box-shadow: none;
  }
  .ea-layer-base {
    --ea-spot: radial-gradient(circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px), transparent calc(var(--ea-spot-r, 0px) - 1px), #000 calc(var(--ea-spot-r, 0px) + 1px));
    mask-image: var(--ea-spot); -webkit-mask-image: var(--ea-spot);
  }
  .ea-layer-ink {
    --ea-spot: radial-gradient(circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px), #000 calc(var(--ea-spot-r, 0px) + 1px), transparent calc(var(--ea-spot-r, 0px) + 2px));
    mask-image: var(--ea-spot); -webkit-mask-image: var(--ea-spot);
  }
  .ea-name { --ea-mask-top: 0.115em; --ea-mask-bottom: 0.115em; position: static; display: block; line-height: 1; }
  .ea-name-first, .ea-name-last { position: absolute; white-space: nowrap; }
  .ea-name-first { top: calc(var(--ea-top) - 0.136em); left: -0.02em; margin: 0; font-size: calc(185 * var(--ea-u)); }
  .ea-name-last { top: calc(var(--ea-last-top) - 0.136em); right: -0.02em; margin: 0; font-size: calc(185 * var(--ea-u)); }
  .ea-pad { position: absolute; z-index: 1; top: calc(var(--ea-last-base) + 16 * var(--ea-u)); left: calc(560 * var(--ea-u)); width: calc(100% - 560 * var(--ea-u)); height: calc(100% - var(--ea-last-base) - 24 * var(--ea-u)); }
  .ea-pad-inner { min-height: 0; padding: 12px 12px 0 24px; }
  .ea-intro { position: absolute; z-index: 3; top: calc(var(--ea-last-top) + 40 * var(--ea-u)); left: 0; width: calc(320 * var(--ea-u)); }
  .ea-book { position: absolute; z-index: 1; top: var(--ea-top); right: 0; width: calc(310 * var(--ea-u)); }
  .ea-book-frame { height: calc(195 * var(--ea-u)); aspect-ratio: auto; }
  .ea-socials { position: absolute; z-index: 3; bottom: 28px; left: 0; }
}

.ea-book-slot { position: absolute; inset: 0; display: grid; place-items: center; transform-style: preserve-3d; }
.ea-book-stage { position: absolute; inset: 0; text-align: left; display: grid; place-items: center; perspective: 900px; }
.ea-book-shadow { position: absolute; bottom: 9cqh; width: 46cqh; height: 7cqh; border-radius: 50%; background: radial-gradient(closest-side, rgb(23 20 18 / 0.35), transparent); filter: blur(4px); }
.ea-book-3d { --ea-book-depth: 9cqh; position: relative; display: block; height: 74cqh; aspect-ratio: 0.72; transform-style: preserve-3d; }
.ea-book-3d > span { position: absolute; }
.ea-book-back { display: block; inset: 0; border-radius: 2px 5px 5px 2px; background: color-mix(in srgb, var(--ea-cover, #171412) 78%, black); transform: translateZ(calc(var(--ea-book-depth) / -2)); }
.ea-book-edge { display: block; top: 2%; right: 0; width: var(--ea-book-depth); height: 96%; background: repeating-linear-gradient(to right, #f3eee6 0 1.5px, #ddd5c8 1.5px 2.5px); transform: translateX(50%) rotateY(90deg); }
.ea-book-spine { top: 0; left: 0; width: var(--ea-book-depth); height: 100%; display: grid; place-items: center; overflow: hidden; background: var(--ea-spine, var(--color-ea-accent)); transform: translateX(-50%) rotateY(-90deg); }
.ea-book-spine > span { color: var(--ea-cover-type, var(--color-ea-ink)); font-size: 3.4cqh; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; transform: rotate(90deg); }
.ea-book-page { inset: 2% 3% 2% 0; display: flex; flex-direction: column; justify-content: center; gap: 2.5cqh; padding: 0 10% 0 14%; background: linear-gradient(to right, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5; transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px)); }
.ea-book-page-chapter { color: var(--color-ea-accent); font-size: 3cqh; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; }
.ea-book-page-text { color: #2a2522; font-size: 3.8cqh; line-height: 1.5; }
.ea-book-folio { position: absolute; bottom: 6%; left: 0; right: 0; color: #77716e; font-size: 3cqh; text-align: center; }
.ea-book-hinge { inset: 0; transform: translateZ(calc(var(--ea-book-depth) / 2)); transform-style: preserve-3d; }
.ea-book-cover { position: absolute; inset: 0; transform-origin: left center; transform-style: preserve-3d; }
.ea-book-cover-front, .ea-book-cover-inside { position: absolute; inset: 0; display: flex; flex-direction: column; backface-visibility: hidden; }
.ea-book-cover-front { justify-content: space-between; padding: 11% 10% 9%; border-radius: 2px 5px 5px 2px; overflow: hidden; background: var(--ea-cover, #171412); color: var(--ea-cover-type, #f6f4f0); box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.25); }
.ea-book-cover-inside { justify-content: center; gap: 2.5cqh; padding: 0 12%; border-radius: 5px 2px 2px 5px; background: linear-gradient(to left, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5; transform: rotateY(180deg); }
.ea-book-inside-title { color: #171412; font-size: 8cqh; font-weight: 900; line-height: 0.95; letter-spacing: -0.02em; text-transform: uppercase; }
.ea-book-title { font-size: 8.2cqh; font-weight: 900; line-height: 0.94; letter-spacing: -0.02em; text-transform: uppercase; }
.ea-book-byline { display: flex; align-items: flex-end; justify-content: space-between; font-size: 2.8cqh; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; }
.ea-book-art { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: inherit; }
.ea-book-title, .ea-book-byline { position: relative; }
.ea-cta-mark { position: relative; display: grid; place-items: center; width: 28px; height: 28px; overflow: hidden; border-radius: 50%; background: var(--color-ea-accent); color: #fff; }
.ea-cta-arrow { position: absolute; width: 44%; height: 44%; transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
.ea-cta-arrow-in { transform: translate(-160%, 160%); }
.ea-book:hover .ea-cta-arrow-out { transform: translate(160%, -160%); }
.ea-book:hover .ea-cta-arrow-in { transform: translate(0, 0); }
`;

export default function EliasHero() {
  const { activeTrack } = useTrack();
  const isCyber = activeTrack === 'cyber';
  const track = TRACK_DATA[activeTrack];
  const accent = isCyber ? '#10B981' : '#FF5500';

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const spotOpenRef = useRef(false);
  const [spotReady, setSpotReady] = useState(false);

  const reduceMotion = useReducedMotion();
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const composition = useMediaQuery(MEDIA.composition);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const depthX = useSpring(pointerX, DEPTH_SPRING);
  const depthY = useSpring(pointerY, DEPTH_SPRING);
  const firstX = useTransform(depthX, (v) => v * -DEFAULT_MOTION.depth.first);
  const firstY = useTransform(depthY, (v) => v * -DEFAULT_MOTION.depth.first * 0.4);
  const lastX = useTransform(depthX, (v) => v * -DEFAULT_MOTION.depth.last);
  const lastY = useTransform(depthY, (v) => v * -DEFAULT_MOTION.depth.last * 0.3);
  const portraitX = useTransform(depthX, (v) => v * DEFAULT_MOTION.depth.portrait);

  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotRadius = useMotionValue(0);
  const spotCentreX = useSpring(spotX, SPOT_SPRING);
  const spotCentreY = useSpring(spotY, SPOT_SPRING);
  const spotXVar = useMotionTemplate`${spotCentreX}px`;
  const spotYVar = useMotionTemplate`${spotCentreY}px`;
  const spotRadiusVar = useMotionTemplate`${spotRadius}px`;

  const depthActive = finePointer && !reduceMotion;
  const spotActive = depthActive && composition && spotReady;
  const spotStyle = {
    '--color-ea-accent': accent,
    '--ea-spot-x': spotXVar,
    '--ea-spot-y': spotYVar,
    '--ea-spot-r': spotRadiusVar,
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setSpotReady(true), DEFAULT_MOTION.spotlight.readyAfter * 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const handlePointerMove = (event) => {
    if (!depthActive) return;
    pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    if (!spotActive || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (!spotOpenRef.current) {
      spotOpenRef.current = true;
      if (spotRadius.get() < 1) {
        spotCentreX.jump(x);
        spotCentreY.jump(y);
      }
      animate(spotRadius, DEFAULT_MOTION.spotlight.radius, { duration: 0.6, ease: EASE });
    }
    spotX.set(x);
    spotY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    spotOpenRef.current = false;
    animate(spotRadius, 0, { duration: 0.45, ease: EASE });
  };

  const books = isCyber
    ? [
        {
          label: 'Featured SOC Tool',
          title: 'L2-Unmasker',
          coverLines: ['L2', 'UNMASKER'],
          topics: ['ARP Forensics', 'SOC UI'],
          art: 'lamp',
          colors: { cover: '#10241d', type: '#10B981', spine: '#10B981' },
          chapter: 'Module 01',
          chapterTitle: 'Subnet Defense',
          text: 'Real-time Layer-2 ARP sweep daemon with automated IP-to-MAC resolution and rogue device isolation.',
        },
        {
          label: '10-Lab Suite',
          title: 'SOC & Kernel',
          coverLines: ['KERNEL', 'AUDITING'],
          topics: ['Splunk', 'iptables'],
          art: 'path',
          colors: { cover: '#0f172a', type: '#f8fafc', spine: '#06B6D4' },
          chapter: 'Module 02',
          chapterTitle: 'SIEM & Hardening',
          text: '10 defensive & offensive labs covering Splunk brute-force detection, kernel auditing, and Nmap recon.',
        },
      ]
    : [
        {
          label: 'Live Production',
          title: 'ACET eVote',
          coverLines: ['ACET', 'eVOTE'],
          topics: ['React', 'Supabase'],
          art: 'sunrise',
          colors: { cover: '#1c1917', type: '#FF5500', spine: '#FF5500' },
          chapter: 'Release 01',
          chapterTitle: 'Campus Voting',
          text: 'Multi-tenant Student Council election platform with strict voter isolation and Email OTP verification.',
        },
        {
          label: 'First Client',
          title: 'PrintXpress',
          coverLines: ['PRINT', 'XPRESS'],
          topics: ['Next.js', 'UPI QR'],
          art: 'days',
          colors: { cover: '#171412', type: '#F59E0B', spine: '#FF5500' },
          chapter: 'Release 02',
          chapterTitle: 'Live Telemetry',
          text: 'Commercial print & delivery web platform with automated print workflows and live order telemetry.',
        },
      ];

  const contextValue = {
    NAME: { first: 'Praveen', last: 'Kumar' },
    INTRO: {
      roles: isCyber ? ['Cybersecurity', 'SOC Analyst'] : ['AI Engineer', 'Full-Stack Dev'],
      headline: isCyber ? ['Cybersecurity &', 'SOC Engineer'] : ['AI Full-Stack', 'Engineer'],
      description: track.heroSubtitle,
    },
    BOOKS: books,
    BOOK_CARD: { href: '#showreel', open: 'Open', close: 'Close', folio: '01' },
    LETTER: {
      eyebrow: isCyber ? 'Security Log' : 'Engineering Note',
      greeting: 'Hi Recruiter,',
      stamp: isCyber ? 'VERIFIED' : 'SHIPPED',
      postmark: 'ACET',
      seal: 'PK',
      sealing: 'Ready',
      counter: 'Note',
      messages: isCyber
        ? [
            'Built L2-Unmasker for real-time ARP spoofing detection and 10+ Splunk & Linux security labs.',
            'Completed Cybersecurity Internship at Hackup Technology & ApexPlanet (8 Weeks).',
          ]
        : [
            'Shipped ACET eVote and PrintXpress (First Client Project) to live production.',
            'Building AI-native apps with Amazon Bedrock, Next.js, React, and Supabase.',
          ],
    },
    SOCIAL_LINKS: [
      { label: 'GitHub', href: SHARED_PROFILE.github },
      { label: 'LinkedIn', href: SHARED_PROFILE.linkedin },
      { label: 'Email', href: `mailto:${SHARED_PROFILE.email}` },
    ],
    MOTION: DEFAULT_MOTION,
    REDUCED: reduceMotion,
  };

  return (
    <EliasContext.Provider value={contextValue}>
      <LazyMotion features={domAnimation}>
        <style>{BLOCK_CSS}</style>
        <section
          ref={sectionRef}
          id="home"
          aria-label="Praveen Kumar"
          className="ea-hero relative border-b border-slate-200 dark:border-white/10"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <AuthorInkFilters isCyber={isCyber} />
          <IntroContext.Provider value={true}>
            <div className="ea-wrap ea-stage">
              <m.div ref={canvasRef} className="ea-canvas" style={spotStyle}>
                <div className="ea-figure">
                  <div className="ea-layer ea-layer-name ea-layer-base">
                    <h1 className="ea-name font-ea-display font-black uppercase">
                      <span className="sr-only">Praveen Kumar</span>
                      <m.span className="ea-name-first text-ea-accent" style={{ x: firstX, y: firstY }}>
                        <MaskedWord text="Praveen" delay={DEFAULT_MOTION.delays.first} from="below" />
                      </m.span>
                      <m.span className="ea-name-last text-ea-ink" style={{ x: lastX, y: lastY }}>
                        <MaskedWord text="Kumar" delay={DEFAULT_MOTION.delays.last} from="above" reverse />
                      </m.span>
                    </h1>
                  </div>

                  {spotActive && (
                    <div aria-hidden className="ea-layer ea-layer-name ea-layer-ink">
                      <div className="ea-name font-ea-display font-black uppercase">
                        <m.span className="ea-name-first ea-ink-first" style={{ x: firstX, y: firstY }}>
                          Praveen
                        </m.span>
                        <m.span className="ea-name-last ea-ink-last" style={{ x: lastX, y: lastY }}>
                          Kumar
                        </m.span>
                      </div>
                    </div>
                  )}

                  <div className="ea-layer ea-layer-portrait ea-layer-base relative z-10 -mt-20 sm:-mt-28 lg:mt-0">
                    <m.div
                      className="ea-portrait-card mx-auto h-96 w-72 overflow-hidden rounded-2xl sm:h-[420px] sm:w-80 lg:mx-0 lg:rounded-none"
                      style={{ x: portraitX }}
                      initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.05 }}
                      animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                      transition={reveal(reduceMotion, DEFAULT_MOTION.delays.portrait, 1.1)}
                    >
                      <img
                        src="/praveen-portrait.png"
                        alt="Praveen Kumar"
                        className="h-full w-full object-cover object-top"
                      />
                    </m.div>
                  </div>

                  {spotActive && (
                    <div aria-hidden className="ea-layer ea-layer-portrait ea-layer-ink">
                      <m.div
                        className="ea-portrait-card"
                        style={{ x: portraitX }}
                      >
                        <img
                          src="/praveen-portrait.png"
                          alt=""
                          className="ea-ink-portrait h-full w-full object-cover object-top"
                        />
                      </m.div>
                    </div>
                  )}
                </div>

                <AuthorIntro />
                <OnScreenContext.Provider value={true}>
                  <TomorrowLetter />
                  <FeaturedBook />
                </OnScreenContext.Provider>
                <SocialLinks />
              </m.div>
            </div>
          </IntroContext.Provider>
        </section>
      </LazyMotion>
    </EliasContext.Provider>
  );
}
