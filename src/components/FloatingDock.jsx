import { Shield, Zap } from 'lucide-react';
import { useTrack } from '../context/TrackContext';

export default function FloatingDock() {
  const { activeTrack, setActiveTrack } = useTrack();
  const isCyber = activeTrack === 'cyber';

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Showreel', href: '#showreel' },
    { label: 'Experience', href: '#universe' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      aria-label="Floating navigation dock"
      className="fixed bottom-4 left-1/2 z-40 flex w-[94%] max-w-2xl -translate-x-1/2 flex-col items-center gap-2 rounded-2xl border border-white/15 bg-[#0B1120]/85 px-3 py-2 shadow-2xl backdrop-blur-xl sm:bottom-6 sm:w-auto sm:flex-row sm:rounded-full sm:px-4"
    >
      {/* Instant Mode Switcher */}
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1">
        <button
          type="button"
          onClick={() => setActiveTrack('cyber')}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
            isCyber
              ? 'bg-[#10B981] text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.45)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Shield className="h-3 w-3" />
          <span>Cyber</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTrack('fullstack')}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
            !isCyber
              ? 'bg-[#FF5500] text-white shadow-[0_0_12px_rgba(255,85,0,0.45)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Zap className="h-3 w-3" />
          <span>AI Dev</span>
        </button>
      </div>

      {/* Section Links */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 sm:pl-2">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="font-mono text-[10px] text-slate-300 transition-colors hover:text-white sm:text-[11px]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
