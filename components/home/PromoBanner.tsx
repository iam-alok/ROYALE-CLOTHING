'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import NeonButton from '@/components/ui/NeonButton';

export default function PromoBanner() {
  return (
    <section className="relative my-10 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-xl3 bg-accent-gradient p-10 text-center sm:p-20"
        >
          <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay">
            <div className="absolute -left-10 top-0 h-60 w-60 rounded-full bg-white/30 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-black/40 blur-3xl" />
          </div>

          <p className="relative mb-2 text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
            Season Finale
          </p>
          <h2 className="relative font-display text-4xl font-bold text-white sm:text-7xl">
            Up to 40% Off
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-white/85">
            The biggest markdown of the year across every category. Limited time,
            unlimited style.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Link href="/women">
              <NeonButton variant="gold">Shop the Sale</NeonButton>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
