import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';

export default function ProjectsGrid({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeCategory));

  return (
    <section id="projects" className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
              01 // Flagship Engineering & Security
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-white">
              Production Systems & Hackathon Builds
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#FF5500] text-white shadow-sm'
                      : 'border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#FF5500]/40 hover:text-[#FF5500] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-[#FF5500]/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#FF5500]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FF5500]">
                    <Layers className="h-3 w-3" />
                    {project.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="text-slate-400 transition-colors hover:text-[#0F172A] dark:hover:text-white"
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

                <h3 className="mt-4 text-lg font-bold text-[#0F172A] dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.highlight}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F172A] transition-colors group-hover:text-[#FF5500] dark:text-slate-200"
              >
                <span>Inspect Architecture</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
