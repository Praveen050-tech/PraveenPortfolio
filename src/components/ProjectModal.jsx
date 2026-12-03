import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Shield, Cpu } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { useTrack } from '../context/TrackContext';

export default function ProjectModal({ project, onClose }) {
  const { activeTrack } = useTrack();
  const isCyber = activeTrack === 'cyber';
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-[#0F172A]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-md bg-[#FF5500]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#FF5500]">
                  {project.badge}
                </span>
                <h3
                  id="modal-title"
                  className="mt-2 text-2xl font-bold text-[#0F172A] dark:text-white"
                >
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:border-[#FF5500] hover:text-[#FF5500] dark:border-slate-700 dark:text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Shield className="h-3.5 w-3.5 text-[#FF5500]" />
                  Problem Statement
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Cpu className="h-3.5 w-3.5 text-[#FF5500]" />
                  Architecture & Implementation
                </h4>
                <ul className="mt-2 space-y-2">
                  {project.architecture.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
                  Key Impact
                </div>
                <p className="mt-1 text-sm font-medium text-[#0F172A] dark:text-slate-100">
                  {project.impact}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {project.securitySuite && (
                <div className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/5 p-4">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                      Explore All 10 Security Projects
                    </span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-[#10B981] underline hover:brightness-125"
                    >
                      GitHub Repo ↗
                    </a>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {project.securitySuite.map((item) => (
                      <a
                        key={item}
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#10B981]/50 hover:text-[#10B981]"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#FF5500] hover:text-[#FF5500] dark:border-slate-700 dark:text-slate-200"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>View Source</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors hover:brightness-110 ${
                    isCyber ? 'bg-[#10B981] text-slate-950' : 'bg-[#FF5500] text-white'
                  }`}
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Visit Live Site ↗</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
