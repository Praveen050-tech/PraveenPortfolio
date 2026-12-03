import { motion } from 'framer-motion';
import { useTrack } from '../context/TrackContext';
import { TRACK_DATA } from '../data/trackData';

export default function CapabilitiesStrip() {
  const { activeTrack } = useTrack();
  const data = TRACK_DATA[activeTrack];
  const isCyber = activeTrack === 'cyber';
  const textAccent = isCyber ? 'text-[#10B981]' : 'text-[#FF5500]';

  return (
    <section id="capabilities" className="border-b border-slate-200 py-16 dark:border-white/10 sm:py-20">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <span className={`font-mono text-xs font-semibold uppercase tracking-widest ${textAccent}`}>
          05 Capabilities
        </span>
        <h2 className="mt-2 font-serif text-4xl text-[#0F172A] dark:text-white sm:text-5xl">
          Core <span className={`italic ${textAccent}`}>Stack.</span>
        </h2>

        <motion.div
          key={activeTrack}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-slate-700 dark:text-slate-200 sm:text-base"
        >
          {data.capabilities.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-3">
              <span
                className={`transition-colors ${
                  isCyber ? 'hover:text-[#10B981]' : 'hover:text-[#FF5500]'
                }`}
              >
                {item}
              </span>
              {idx < data.capabilities.length - 1 && (
                <span className={textAccent}>·</span>
              )}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
