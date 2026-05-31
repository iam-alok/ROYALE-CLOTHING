'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import HeroSceneLoader from '@/components/three/HeroSceneLoader';
import NeonButton from '@/components/ui/NeonButton';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* 3D scene */}
      <div className="absolute inset-0">
        <HeroSceneLoader />
      </div>

      {/* Gradient overlays for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-base/40 via-transparent to-base" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-base/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.5em] text-accent/90"
        >
          The Future of Fashion
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="font-display text-5xl font-bold leading-[0.95] text-white sm:text-7xl lg:text-8xl"
        >
          ROYALE
          <br />
          <span className="gold-text">CLOTHING</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mx-auto mt-6 max-w-xl text-base text-white/65 sm:text-lg"
        >
          Cinematic silhouettes. Premium materials. A wardrobe engineered for
          those who define the era — not follow it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/men">
            <NeonButton variant="solid">Shop Collection</NeonButton>
          </Link>
          <Link href="/women">
            <NeonButton variant="outline">Explore Women</NeonButton>
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/25 p-1.5"
        >
          <span className="h-2 w-1 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
