import { useState } from 'react';
import { Check, Copy, Send, Download } from 'lucide-react';
import { SHARED_PROFILE as PROFILE, TRACK_DATA } from '../data/trackData';
import { useTrack } from '../context/TrackContext';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Contact() {
  const { activeTrack } = useTrack();
  const isCyber = activeTrack === 'cyber';
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    try {
      await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio Inquiry from ${form.name}`,
        }),
      });
    } catch {
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${form.name}`
      )}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    }
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer id="contact" className="py-16 sm:py-20">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="glass-card grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-10 lg:grid-cols-2">
          {/* Left: Direct Recruiter Links */}
          <div className="flex flex-col justify-between">
            <div>
              <span
                className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                  isCyber ? 'text-[#10B981]' : 'text-[#FF5500]'
                }`}
              >
                05 // Recruiter Contact
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#0F172A] dark:text-white sm:text-3xl">
                Let&apos;s Connect for Placement &amp; Engineering Roles
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Targeting SOC Analyst, Security Engineer, and Software Development Engineer (SDE) opportunities.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#070B14]/80 px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#10B981]/50 hover:text-[#10B981]"
                >
                  {copied ? <Check className="h-4 w-4 text-[#10B981]" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Email Copied!' : PROFILE.email}</span>
                </button>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#070B14]/80 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#070B14]/80 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5 text-xs text-slate-400">
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.college}
            </div>
          </div>

          {/* Right: Quick Message Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-slate-400">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Recruiter / Hiring Manager"
                className="w-full rounded-lg border border-white/10 bg-[#070B14]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#10B981]"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-slate-400">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full rounded-lg border border-white/10 bg-[#070B14]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#10B981]"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-slate-400">Message</label>
              <textarea
                rows={3}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Role details or interview schedule..."
                className="w-full rounded-lg border border-white/10 bg-[#070B14]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#10B981]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition-all hover:brightness-110 ${
                  isCyber
                    ? 'bg-gradient-to-r from-[#10B981] to-[#06B6D4] text-slate-950'
                    : 'bg-gradient-to-r from-[#FF5500] to-[#F59E0B] text-white'
                }`}
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>

              <a
                href={TRACK_DATA[activeTrack].resumePath}
                download={TRACK_DATA[activeTrack].resumeFilename}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 hover:text-[#FF5500]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>

            {submitted && (
              <div className="rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-3.5 py-2 font-mono text-xs text-[#10B981]">
                ✓ Message queued! Thank you for reaching out — Praveen will respond shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </footer>
  );
}
