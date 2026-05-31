'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import NeonButton from '@/components/ui/NeonButton';

export default function FashionBanner() {
  return (
    <section className="relative my-10 overflow-hidden">
      <div className="relative mx-auto flex min-h-[60vh] max-w-7xl items-center overflow-hidden rounded-xl3 px-4 sm:px-6">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80"
          alt="Fashion editorial"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-lg py-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold">
            Autumn / Winter
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
            Engineered for the Cold. Designed for the Spotlight.
          </h2>
          <p className="mt-4 max-w-md text-white/70">
            Discover the season's defining outerwear — sculpted, insulated, and
            unmistakably ROYALE.
          </p>
          <div className="mt-8">
            <Link href="/men">
              <NeonButton variant="gold">Shop the Drop</NeonButton>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
