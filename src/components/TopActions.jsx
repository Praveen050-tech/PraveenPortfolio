import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, Moon, Shield, Sun, X, Zap } from 'lucide-react';
import { SHARED_PROFILE, TRACK_DATA } from '../data/trackData';
import { useTrack } from '../context/TrackContext';

export default function TopActions() {
  const [copied, setCopied] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const { activeTrack, setActiveTrack, darkMode, toggleDarkMode } = useTrack();
  const isCyber = activeTrack === 'cyber';

  const dismissOnboarding = () => {
    setShowOnboarding(false);
  };

  useEffect(() => {
    if (!showOnboarding) return;
    const timer = setTimeout(dismissOnboarding, 6500);
    return () => clearTimeout(timer);
  }, [showOnboarding]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SHARED_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <>
      <a
        href="#home"
        className="fixed left-4 top-4 z-40 inline-flex items-center gap-2 rounded-full border border-slate-300/60 bg-white/85 px-3.5 py-2 font-mono text-xs font-bold tracking-tight text-[#0F172A] backdrop-blur-md transition-colors hover:border-slate-400 dark:border-white/15 dark:bg-[#0F172A]/80 dark:text-white sm:left-6 sm:top-6"
      >
        <span>Praveen Kumar</span>
        <span className={isCyber ? 'text-[#10B981]' : 'text-[#FF5500]'}>/ PK.dev</span>
      </a>

      {/* Centered Header Mode Switcher */}
      <div className="fixed left-1/2 top-4 z-40 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-slate-300/60 bg-white/85 p-1 backdrop-blur-md dark:border-white/15 dark:bg-[#0F172A]/85 sm:top-6 lg:flex">
        <button
          type="button"
          onClick={() => setActiveTrack('cyber')}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
            isCyber
              ? 'border border-[#10B981] bg-[#10B981]/15 text-[#10B981] shadow-[0_0_16px_rgba(16,185,129,0.25)]'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <Shield className="h-3.5 w-3.5" />
          <span>CYBERSECURITY &amp; SOC</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTrack('fullstack')}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
            !isCyber
              ? 'border border-[#FF5500] bg-[#FF5500]/15 text-[#FF5500] shadow-[0_0_16px_rgba(255,85,0,0.25)]'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          <span>AI &amp; FULL-STACK DEV</span>
        </button>
      </div>

      {/* App-style Onboarding Pop-up with faded backdrop (appears every visit) */}
      <AnimatePresence>
        {showOnboarding && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={dismissOnboarding}
              className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-1/2 top-16 z-50 w-[90%] max-w-xs -translate-x-1/2 rounded-2xl border border-slate-300/80 bg-white/95 p-3.5 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0F172A]/95 sm:top-[74px]"
            >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
                  2 Roles Available
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Tap the switcher to explore{' '}
                  <span className="font-semibold text-[#10B981]">Cybersecurity</span> or{' '}
                  <span className="font-semibold text-[#FF5500]">AI &amp; Full-Stack</span>.
                </p>
              </div>
              <button
                type="button"
                onClick={dismissOnboarding}
                aria-label="Dismiss tip"
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-2.5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTrack(isCyber ? 'fullstack' : 'cyber');
                  dismissOnboarding();
                }}
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-white transition-all hover:brightness-110 ${
                  isCyber ? 'bg-[#FF5500]' : 'bg-[#10B981] text-slate-950'
                }`}
              >
                Switch Role
              </button>
              <button
                type="button"
                onClick={dismissOnboarding}
                className="rounded-full border border-slate-300 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
              >
                Got it
              </button>
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="fixed right-4 top-4 z-40 flex items-center gap-2 sm:right-6 sm:top-6">
      <button
        type="button"
        onClick={handleCopy}
        title={`Copy ${SHARED_PROFILE.email}`}
        className="hidden items-center gap-1.5 rounded-full border border-slate-300/60 bg-white/85 px-3.5 py-2 font-mono text-xs text-slate-800 backdrop-blur-md transition-colors hover:border-slate-400 dark:border-white/15 dark:bg-[#0F172A]/80 dark:text-slate-200 dark:hover:border-white/35 dark:hover:text-white sm:inline-flex"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>{SHARED_PROFILE.email}</span>
          </>
        )}
      </button>

      <a
        href={TRACK_DATA[activeTrack].resumePath}
        download={TRACK_DATA[activeTrack].resumeFilename}
        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-semibold shadow-lg transition-all hover:brightness-110 ${
          isCyber
            ? 'bg-[#10B981] text-slate-950 shadow-[#10B981]/25'
            : 'bg-[#FF5500] text-white shadow-[#FF5500]/25'
        }`}
      >
        <Download className="h-3.5 w-3.5" />
        <span>Download Resume</span>
      </a>

      <button
        type="button"
        onClick={toggleDarkMode}
        aria-label="Toggle Light/Dark theme"
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-white/85 text-slate-800 backdrop-blur-md transition-colors hover:border-slate-400 dark:border-white/15 dark:bg-[#0F172A]/80 dark:text-slate-200 dark:hover:border-white/35 dark:hover:text-white"
      >
        {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
      </div>
    </>
  );
}
