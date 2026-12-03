import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="bg-grid-pattern relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF5500]/30 bg-[#FF5500]/10 px-3 py-1 font-mono text-xs font-medium text-[#FF5500]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>SOC Analyst · Security Engineer · Full-Stack SDE</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl dark:text-white">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {PROFILE.subheadline}
          </p>

          <p className="mt-3 font-mono text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            {PROFILE.education.degree} · {PROFILE.education.college} ({PROFILE.education.university})
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 dark:bg-[#FF5500] dark:hover:bg-[#E04800]"
            >
              <span>Inspect Flagship Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#FF5500] hover:text-[#FF5500] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF5500]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#FF5500] hover:text-[#FF5500] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF5500]"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#FF5500] hover:text-[#FF5500] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF5500]"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* Key Metrics Strip (Glassmorphism Cards) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROFILE.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200/80 bg-white/75 p-5 shadow-sm backdrop-blur-md transition-all hover:border-[#FF5500]/40 dark:border-slate-800 dark:bg-slate-900/65"
            >
              <div className="font-mono text-2xl font-bold text-[#FF5500]">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                {metric.label}
              </div>
              <div className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                {metric.sublabel}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
