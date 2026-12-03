import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useTrack } from '../context/TrackContext';
import { TRACK_DATA } from '../data/trackData';
import { GithubIcon } from './SocialIcons';

export default function ViewfinderShowreel({ onSelectProject }) {
  const { activeTrack } = useTrack();
  const data = TRACK_DATA[activeTrack];
  const isCyber = activeTrack === 'cyber';
  const [cyberFilter, setCyberFilter] = useState('All 12 Builds');

  const visibleProjects =
    isCyber && cyberFilter !== 'All 12 Builds'
      ? data.projects.filter((p) => p.filterGroup === cyberFilter)
      : data.projects;

  const borderAccent = isCyber ? 'border-[#10B981]/40' : 'border-[#FF5500]/40';
  const textAccent = isCyber ? 'text-[#10B981]' : 'text-[#FF5500]';
  const badgeBg = isCyber
    ? 'bg-[#10B981]/15 text-[#10B981]'
    : 'bg-[#FF5500]/15 text-[#FF5500]';

  return (
    <section id="showreel" className="border-b border-slate-200 py-20 dark:border-white/10 sm:py-24">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className={`font-mono text-xs font-semibold uppercase tracking-widest ${textAccent}`}>
              02 Showreel
            </span>
            <h2 className="mt-2 font-serif text-4xl text-[#0F172A] dark:text-white sm:text-5xl">
              Selected <span className={`italic ${textAccent}`}>Operations</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400">
            DRAG OR CLICK ANY CARD TO INSPECT ARCHITECTURE
          </span>
        </div>

        {/* Viewfinder HUD Frame */}
        <div className={`glass-card relative rounded-2xl border p-5 sm:p-8 ${borderAccent}`}>
          {/* Top HUD Telemetry */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 animate-pulse rounded-full ${
                  isCyber ? 'bg-[#10B981]' : 'bg-[#FF5500]'
                }`}
              />
              <span className="font-semibold text-white">
                {data.telemetryStatus} 00:00:00:00
              </span>
            </div>
            <div className="text-slate-400">{data.telemetrySpecs}</div>
          </div>

          {/* 01 / 02 / 03 Numbered Pillars */}
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {data.pillars.map((pillar) => (
              <div
                key={pillar.num}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-[#F4F3EF] px-4 py-2.5 font-mono text-xs dark:border-white/10 dark:bg-black/30"
              >
                <span className={`font-bold ${textAccent}`}>{pillar.num}</span>
                <span className="text-[#0F172A] dark:text-slate-200">{pillar.title}</span>
              </div>
            ))}
          </div>

          {/* Cyber Mode Filterable Matrix Tabs */}
          {isCyber && data.filters && (
            <div className="mb-6 flex flex-wrap gap-2">
              {data.filters.map((filter) => {
                const active = cyberFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setCyberFilter(filter)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                      active
                        ? 'bg-[#10B981] text-slate-950'
                        : 'border border-slate-300 bg-[#F4F3EF] text-slate-700 hover:border-[#10B981]/50 hover:text-[#10B981] dark:border-white/10 dark:bg-black/30 dark:text-slate-300'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          )}

          {/* Project Grid filling full HUD width */}
          <motion.div
            key={activeTrack}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-slate-400 dark:border-white/10 dark:bg-[#070B14]/90 dark:hover:border-white/30"
              >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${badgeBg}`}>
                        {project.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        0{idx + 1}
                      </span>
                    </div>

                    {project.status === 'Under Production' && (
                      <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                        <span>Under Production</span>
                      </div>
                    )}

                    <h3 className="mt-4 text-lg font-bold text-[#0F172A] dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                      {project.stack}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3">
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-200 transition-colors ${
                        isCyber ? 'group-hover:text-[#10B981]' : 'group-hover:text-[#FF5500]'
                      }`}
                    >
                      Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="text-slate-400 hover:text-white"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#FF5500] px-2.5 py-1 font-mono text-[11px] font-semibold text-white transition-all hover:brightness-110"
                        >
                          <span>Visit Live Site</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
