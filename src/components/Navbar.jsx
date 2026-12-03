import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE, TRACKS } from '../data/portfolioData';

export default function Navbar({ activeTrack, onSelectTrack }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Arsenal', href: '#arsenal' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certifications', href: '#certifications' },
  ];

  const getTrackPillStyle = (id) => {
    if (activeTrack !== id) {
      return 'text-slate-400 hover:text-slate-200';
    }
    if (id === 'cyber') {
      return 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 shadow-[0_0_12px_rgba(16,185,129,0.25)]';
    }
    if (id === 'fullstack') {
      return 'bg-[#FF5500]/20 text-[#FF5500] border border-[#FF5500]/40 shadow-[0_0_12px_rgba(255,85,0,0.25)]';
    }
    return 'bg-white/10 text-white border border-white/20';
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070B14]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#"
          className="font-mono text-base font-bold tracking-tight text-white"
        >
          PK<span className="text-[#10B981]">.</span><span className="text-[#FF5500]">dev</span>
        </a>

        {/* Dual-Track Pill Toggle */}
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0F172A]/90 p-1 md:flex">
          {TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => onSelectTrack(track.id)}
              className={`rounded-full px-3.5 py-1 font-mono text-xs font-medium transition-all ${getTrackPillStyle(track.id)}`}
            >
              {track.label}
            </button>
          ))}
        </div>

        {/* Section Links + Resume */}
        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={PROFILE.resumePath}
            download="Praveen_Kumar_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FF5500] to-[#F59E0B] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,85,0,0.35)] transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0F172A] text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#070B14] px-4 py-4 md:hidden">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  onSelectTrack(track.id);
                  setMobileOpen(false);
                }}
                className={`rounded-full px-3 py-1 font-mono text-xs font-medium ${getTrackPillStyle(track.id)}`}
              >
                {track.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
