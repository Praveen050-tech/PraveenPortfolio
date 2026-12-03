import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Cpu, Terminal, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function SplitHero({ activeTrack, onSelectTrack }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const terminalLines =
    activeTrack === 'cyber'
      ? [
          { prompt: 'praveen@kali:~$', cmd: 'whoami', out: 'SOC Analyst · Threat Hunter · CTF Author' },
          { prompt: 'praveen@kali:~$', cmd: 'l2-unmasker --arp-sweep 192.168.1.0/24', out: '[OK] 0 rogue MACs detected · Subnet clean' },
        ]
      : activeTrack === 'fullstack'
      ? [
          { prompt: 'praveen@dev:~$', cmd: 'npm run deploy', out: 'Deployed evote-acet.vercel.app (Production)' },
          { prompt: 'praveen@dev:~$', cmd: 'aws bedrock invoke-model --voice-sync', out: '[200 OK] Stock Bridge multilingual sync active' },
        ]
      : [
          { prompt: 'praveen@kali:~$', cmd: 'whoami', out: 'Cybersecurity & SOC Analyst (7.71 CGPA)' },
          { prompt: 'praveen@dev:~$', cmd: 'npm run deploy', out: 'AI-Native Full-Stack Engineer · Ready for Impact' },
        ];

  return (
    <section className="bg-cyber-grid relative overflow-hidden border-b border-white/10 py-14 sm:py-20">
      {/* Ambient Radial Glows */}
      <div
        className={`pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full blur-[120px] transition-opacity duration-500 ${
          activeTrack === 'fullstack' ? 'opacity-10' : 'opacity-25'
        } bg-[#10B981]`}
      />
      <div
        className={`pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full blur-[120px] transition-opacity duration-500 ${
          activeTrack === 'cyber' ? 'opacity-10' : 'opacity-25'
        } bg-[#FF5500]`}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Center / Top Intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0F172A]/80 px-3.5 py-1 font-mono text-xs text-slate-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
            <span>{PROFILE.education.degree} · {PROFILE.education.cgpa} · {PROFILE.education.university}</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {PROFILE.name}
          </h1>

          <div className="mt-3 h-7 font-mono text-sm font-semibold sm:text-base">
            <span className="text-[#10B981]">&gt;_ </span>
            <span className="bg-gradient-to-r from-[#10B981] via-[#06B6D4] to-[#FF5500] bg-clip-text text-transparent">
              {PROFILE.roles[roleIndex]}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {PROFILE.bio}
          </p>

          {/* Socials & Quick-Copy Email */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0F172A]/80 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0F172A]/80 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0F172A]/80 px-4 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-[#10B981]/50 hover:text-[#10B981]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#10B981]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied Email!' : PROFILE.email}</span>
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0F172A]/80 px-3 py-2 text-xs text-slate-200 transition-colors hover:border-[#FF5500]/50 hover:text-[#FF5500]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Interactive Split-Hero Domain Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Left Side: Cybersecurity & SOC */}
          <button
            type="button"
            onClick={() => onSelectTrack(activeTrack === 'cyber' ? 'all' : 'cyber')}
            className={`glass-card group rounded-2xl p-6 text-left transition-all ${
              activeTrack === 'cyber'
                ? 'border-[#10B981]/60 shadow-[0_0_30px_rgba(16,185,129,0.2)]'
                : 'hover:border-[#10B981]/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#10B981]/15 px-3 py-1 font-mono text-xs font-semibold text-[#10B981]">
                <Shield className="h-4 w-4" />
                TRACK 01 // CYBERSECURITY & SOC
              </span>
              <span className="font-mono text-xs text-slate-400 group-hover:text-[#10B981]">
                {activeTrack === 'cyber' ? 'Active (Click to Reset)' : 'Filter Track →'}
              </span>
            </div>
            <h2 className="mt-4 text-xl font-bold text-white">
              Cybersecurity & SOC Analyst
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Layer-2 ARP forensics, zero-trust voice biometrics, threat intelligence, and CTF challenge engineering.
            </p>
          </button>

          {/* Right Side: AI & Full-Stack */}
          <button
            type="button"
            onClick={() => onSelectTrack(activeTrack === 'fullstack' ? 'all' : 'fullstack')}
            className={`glass-card group rounded-2xl p-6 text-left transition-all ${
              activeTrack === 'fullstack'
                ? 'border-[#FF5500]/60 shadow-[0_0_30px_rgba(255,85,0,0.2)]'
                : 'hover:border-[#FF5500]/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#FF5500]/15 px-3 py-1 font-mono text-xs font-semibold text-[#FF5500]">
                <Cpu className="h-4 w-4" />
                TRACK 02 // AI & FULL-STACK
              </span>
              <span className="font-mono text-xs text-slate-400 group-hover:text-[#FF5500]">
                {activeTrack === 'fullstack' ? 'Active (Click to Reset)' : 'Filter Track →'}
              </span>
            </div>
            <h2 className="mt-4 text-xl font-bold text-white">
              AI & Full-Stack Developer
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Amazon Bedrock voice workflows, explainable ML detectors, multi-tenant Supabase apps, and Flutter BLE systems.
            </p>
          </button>
        </div>

        {/* Live Interactive Terminal Card */}
        <motion.div
          key={activeTrack}
          initial={{ opacity: 0.7, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="glass-card mx-auto mt-6 max-w-4xl rounded-xl p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Terminal className="h-3.5 w-3.5" />
                live-status — {activeTrack === 'cyber' ? 'kali-soc' : activeTrack === 'fullstack' ? 'prod-deploy' : 'dual-track'}
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">ACET · R2021</span>
          </div>
          <div className="space-y-2 font-mono text-xs sm:text-sm">
            {terminalLines.map((line) => (
              <div key={line.cmd} className="space-y-0.5">
                <div>
                  <span className={line.prompt.includes('kali') ? 'text-[#10B981]' : 'text-[#FF5500]'}>
                    {line.prompt}
                  </span>{' '}
                  <span className="text-slate-100">{line.cmd}</span>
                </div>
                <div className="pl-4 text-slate-400">↳ {line.out}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
