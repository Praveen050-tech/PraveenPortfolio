import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Download, ArrowDown } from 'lucide-react';
import { useTrack } from '../context/TrackContext';
import { SHARED_PROFILE, TRACK_DATA } from '../data/trackData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function EditorialHero() {
  const { activeTrack, setActiveTrack } = useTrack();
  const data = TRACK_DATA[activeTrack];
  const isCyber = activeTrack === 'cyber';

  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSec) => {
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center border-b border-slate-200 px-4 pb-24 pt-24 dark:border-white/10 sm:px-8 lg:px-12"
    >
      <div className="relative w-full">
        {/* Top Telemetry Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 font-mono text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isCyber ? 'bg-[#10B981]' : 'bg-[#FF5500]'
              }`}
            />
            <span>01 // {data.label}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>UPTIME {formatTimer(seconds)}</span>
            <span className="hidden sm:inline">{SHARED_PROFILE.university}</span>
          </div>
        </div>

        {/* Mobile Mode Switcher (hidden on lg+ where it's centered in header) */}
        <div className="mb-10 flex flex-wrap items-center gap-2 lg:hidden">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Select Mode:
          </span>
          <button
            type="button"
            onClick={() => setActiveTrack('cyber')}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-all ${
              isCyber
                ? 'border-[#10B981] bg-[#10B981]/15 text-[#10B981] shadow-[0_0_20px_rgba(16,185,129,0.25)]'
                : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white'
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            <span>CYBERSECURITY &amp; SOC</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTrack('fullstack')}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-all ${
              !isCyber
                ? 'border-[#FF5500] bg-[#FF5500]/15 text-[#FF5500] shadow-[0_0_20px_rgba(255,85,0,0.25)]'
                : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>AI &amp; FULL-STACK DEV</span>
          </button>
        </div>

        {/* Editorial Serif + Italic Display Title */}
        <motion.div
          key={activeTrack}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="font-serif text-6xl leading-[1.02] tracking-tight text-[#0F172A] dark:text-white sm:text-8xl lg:text-9xl">
            {SHARED_PROFILE.name.split(' ')[0]}{' '}
            <span className={`italic ${isCyber ? 'text-[#10B981]' : 'text-[#FF5500]'}`}>
              {SHARED_PROFILE.name.split(' ')[1]}
            </span>
          </h1>

          <p className="mt-4 font-serif text-2xl text-slate-700 dark:text-slate-200 sm:text-3xl">
            {data.heroPrefix}{' '}
            <span className={`italic ${isCyber ? 'text-[#10B981]' : 'text-[#FF5500]'}`}>
              {data.heroItalic}
            </span>
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {data.heroSubtitle}
          </p>
        </motion.div>

        {/* Dual CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={SHARED_PROFILE.resumePath}
            download="Praveen_Kumar_Resume.pdf"
            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-semibold transition-all hover:brightness-110 ${
              isCyber
                ? 'bg-[#10B981] text-slate-950'
                : 'bg-[#FF5500] text-white'
            }`}
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>

          <a
            href="#showreel"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 font-mono text-xs font-semibold text-[#0F172A] transition-colors hover:border-slate-400 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/35 dark:hover:bg-white/10"
          >
            <span>Explore Showreel</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>

        {/* Compact Profile Strip */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 dark:border-white/10 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-slate-600 dark:text-slate-300">
            {SHARED_PROFILE.roleStrip}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={SHARED_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white/80 px-3 py-1.5 font-mono text-xs text-slate-700 transition-colors hover:border-slate-400 hover:text-[#0F172A] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={SHARED_PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white/80 px-3 py-1.5 font-mono text-xs text-slate-700 transition-colors hover:border-slate-400 hover:text-[#0F172A] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
