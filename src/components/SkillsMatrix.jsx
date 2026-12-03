import { motion } from 'framer-motion';
import { ShieldAlert, Code2, Server } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

const ICONS = {
  'Security & Forensics': ShieldAlert,
  Languages: Code2,
  'Full-Stack & Cloud': Server,
};

export default function SkillsMatrix() {
  return (
    <section id="skills" className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1120]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
            02 // Technical Arsenal
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-white">
            Security, Languages & Cloud Stack
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILLS.map((group, index) => {
            const Icon = ICONS[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF5500]/10 text-[#FF5500]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-[#FF5500]/40 hover:text-[#FF5500] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
