'use client';

import { motion } from 'framer-motion';

export default function LoadingScreen({ label = 'ROYALE' }: { label?: string }) {
  return (
    <div className="flex h-full min-h-[40vh] w-full items-center justify-center">
      <div className="relative flex flex-col items-center">
        <div className="relative h-24 w-24">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-accent/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="absolute inset-2 rounded-full border-t-2 border-accent"
            animate={{ rotate: -360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="absolute inset-6 rounded-full bg-accent-gradient blur-md"
            animate={{ scale: [0.8, 1.1, 0.8], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <motion.p
          className="mt-6 font-display text-sm uppercase tracking-[0.5em] text-white/70"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {label}
        </motion.p>
      </div>
    </div>
  );
}
