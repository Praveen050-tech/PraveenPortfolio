import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export default function Timeline() {
  return (
    <section id="experience" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            03 // Experience & Leadership
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Internships & Security Community
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {TIMELINE.map((item, idx) => {
            const isCyber = item.track === 'cyber';
            return (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`glass-card rounded-xl p-6 transition-colors ${
                  isCyber ? 'hover:border-[#10B981]/40' : 'hover:border-[#FF5500]/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isCyber
                          ? 'bg-[#10B981]/15 text-[#10B981]'
                          : 'bg-[#FF5500]/15 text-[#FF5500]'
                      }`}
                    >
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">{item.role}</h3>
                      <p className="text-xs font-medium text-slate-400">{item.org}</p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      isCyber
                        ? 'bg-[#10B981]/15 text-[#10B981]'
                        : 'bg-[#FF5500]/15 text-[#FF5500]'
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
