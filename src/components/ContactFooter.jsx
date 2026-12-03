import { Mail, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolioData';

export default function ContactFooter() {
  return (
    <footer className="bg-white py-12 dark:bg-[#0F172A]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <div className="font-mono text-sm font-bold text-[#0F172A] dark:text-white">
            {PROFILE.name} — {PROFILE.role}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Open to SOC Analyst, Security Engineer, and SDE placement opportunities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-[#FF5500] hover:text-[#FF5500] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{PROFILE.email}</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-slate-700 transition-colors hover:border-[#FF5500] hover:text-[#FF5500] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <GithubIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-slate-700 transition-colors hover:border-[#FF5500] hover:text-[#FF5500] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.resumePath}
            download="Praveen_Kumar_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5500] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E04800]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume (PDF)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
