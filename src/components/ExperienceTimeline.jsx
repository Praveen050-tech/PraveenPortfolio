import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
            03 // Experience & Leadership
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-white">
            Internships & Security Community
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPERIENCE.map((item, index) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#FF5500]/40 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-[#FF5500] dark:bg-slate-800">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                      {item.role}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.organization}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-md bg-[#FF5500]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FF5500]">
                  {item.type}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
