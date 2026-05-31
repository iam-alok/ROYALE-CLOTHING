'use client';

import { motion } from 'framer-motion';
import NeonButton from '@/components/ui/NeonButton';

const perks = [
  'Early access to drops',
  'Free express shipping',
  'Members-only pricing',
  'Exclusive lookbooks',
];

export default function MembershipBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass relative overflow-hidden rounded-xl3 p-10 text-center sm:p-16"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

        <p className="relative mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-accent">
          ROYALE Inner Circle
        </p>
        <h2 className="relative font-display text-3xl font-bold text-white sm:text-5xl">
          Join the <span className="gold-text">Premium Membership</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-white/65">
          Unlock the full ROYALE experience. Priority access, private pricing,
          and a wardrobe that always arrives first.
        </p>

        <div className="relative mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-3">
          {perks.map((perk) => (
            <span
              key={perk}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75"
            >
              {perk}
            </span>
          ))}
        </div>

        <div className="relative mt-10">
          <NeonButton variant="solid">Become a Member</NeonButton>
        </div>
      </motion.div>
    </section>
  );
}
