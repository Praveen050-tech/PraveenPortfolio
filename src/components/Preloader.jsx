import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDone(true);
            onComplete?.();
          }, 220);
          return 100;
        }
        return Math.min(prev + 7, 100);
      });
    }, 28);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.9 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060908] text-white"
        >
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-slate-400">
            Now loading
          </div>
          <div className="mt-2 font-serif text-4xl italic tracking-tight sm:text-5xl">
            The Portfolio
          </div>
          <div className="mt-6 w-56 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-[2px] bg-gradient-to-r from-[#10B981] to-[#FF5500] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 font-mono text-xs text-slate-400">{progress}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
