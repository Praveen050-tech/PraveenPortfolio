import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Shield, Cpu } from 'lucide-react';
import { CYBER_PROJECTS, FULLSTACK_PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';

function ProjectCard({ project, accentColor, onSelectProject }) {
  const isCyber = accentColor === 'cyber';
  const topBorderClass = isCyber
    ? 'border-t-2 border-t-[#10B981] hover:border-[#10B981]/60'
    : 'border-t-2 border-t-[#FF5500] hover:border-[#FF5500]/60';
  const badgeClass = isCyber
    ? 'bg-[#10B981]/15 text-[#10B981]'
    : 'bg-[#FF5500]/15 text-[#FF5500]';
  const actionHoverClass = isCyber
    ? 'group-hover:text-[#10B981]'
    : 'group-hover:text-[#FF5500]';

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3 }}
      className={`glass-card group flex flex-col justify-between rounded-xl p-5 transition-all ${topBorderClass}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold ${badgeClass}`}>
            {project.badge}
          </span>
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub`}
                className="text-slate-400 transition-colors hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} Live Demo`}
                className="text-slate-400 transition-colors hover:text-[#FF5500]"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-3.5 text-lg font-bold text-white">{project.title}</h3>
        <p className="mt-0.5 text-xs font-medium text-slate-400">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.impact}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded border border-white/10 bg-[#070B14]/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectProject(project)}
        className={`mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-200 transition-colors ${actionHoverClass}`}
      >
        <span>View Architecture</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </motion.article>
  );
}

export default function DualProjects({ activeTrack, onSelectProject }) {
  const showCyber = activeTrack === 'all' || activeTrack === 'cyber';
  const showFullstack = activeTrack === 'all' || activeTrack === 'fullstack';
  const isSplit = activeTrack === 'all';

  return (
    <section id="projects" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            01 // Two-Sided Engineering Showcase
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {activeTrack === 'cyber'
              ? 'Cybersecurity & Network Defense'
              : activeTrack === 'fullstack'
              ? 'AI & Full-Stack Engineering'
              : 'Dual-Track Projects'}
          </h2>
        </div>

        <div className={isSplit ? 'grid grid-cols-1 gap-8 lg:grid-cols-2' : 'space-y-8'}>
          {showCyber && (
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                <Shield className="h-4 w-4" />
                <span>Side 1: Cybersecurity & Network Defense</span>
              </div>
              <div className={isSplit ? 'space-y-5' : 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'}>
                {CYBER_PROJECTS.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    accentColor="cyber"
                    onSelectProject={onSelectProject}
                  />
                ))}
              </div>
            </div>
          )}

          {showFullstack && (
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
                <Cpu className="h-4 w-4" />
                <span>Side 2: AI & Full-Stack Engineering</span>
              </div>
              <div className={isSplit ? 'space-y-5' : 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-2'}>
                {FULLSTACK_PROJECTS.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    accentColor="fullstack"
                    onSelectProject={onSelectProject}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
