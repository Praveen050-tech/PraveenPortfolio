import { motion } from 'framer-motion';
import { Award, Briefcase, CheckCircle2 } from 'lucide-react';
import { useTrack } from '../context/TrackContext';
import { SHARED_PROFILE, TRACK_DATA } from '../data/trackData';

export default function UniverseSection() {
  const { activeTrack } = useTrack();
  const data = TRACK_DATA[activeTrack];
  const isCyber = activeTrack === 'cyber';
  const textAccent = isCyber ? 'text-[#10B981]' : 'text-[#FF5500]';

  return (
    <section id="universe" className="border-b border-slate-200 py-20 dark:border-white/10 sm:py-24">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <span className={`font-mono text-xs font-semibold uppercase tracking-widest ${textAccent}`}>
          03 // Architecture &amp; Experience
        </span>

        <motion.div
          key={activeTrack}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-3"
        >
          <h2 className="font-serif text-4xl leading-tight text-[#0F172A] dark:text-white sm:text-6xl">
            {data.universePrefix}{' '}
            <span className={`italic ${textAccent}`}>{data.universeItalic}</span>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {data.universeDescription}
          </p>
        </motion.div>

        {/* Mode-Specific Experience Highlight */}
        <div className="glass-card mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isCyber
                  ? 'bg-[#10B981]/15 text-[#10B981]'
                  : 'bg-[#FF5500]/15 text-[#FF5500]'
              }`}
            >
              <Briefcase className="h-5 w-5" />
            </span>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Verified Experience Highlight
              </div>
              <h3 className="mt-1 text-lg font-bold text-[#0F172A] dark:text-white">
                {data.experienceHighlight.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {data.experienceHighlight.detail}
              </p>
            </div>
          </div>
        </div>

        {/* Verified Certifications */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SHARED_PROFILE.certifications.map((cert) => (
            <div key={cert.issuer} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-2">
                <Award className={`h-4 w-4 ${textAccent}`} />
                <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">{cert.issuer}</h4>
              </div>
              <ul className="mt-3 space-y-2">
                {cert.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${textAccent}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
