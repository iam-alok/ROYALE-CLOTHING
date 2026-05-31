'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const stats = [
  { value: '2M+', label: 'Pieces Shipped' },
  { value: '120+', label: 'Countries' },
  { value: '4.9★', label: 'Avg. Rating' },
];

export default function BrandStory() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] overflow-hidden rounded-xl3"
        >
          <Image
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80"
            alt="Brand story"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-accent/80">
            Our Story
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            Born From the Future. <span className="gold-text">Worn Today.</span>
          </h2>
          <p className="mt-5 text-white/65">
            ROYALE CLOTHING began with a single obsession: to dissolve the line
            between fashion and the future. Every collection is a study in
            contrast — raw streetwear energy refined through couture
            craftsmanship and forward-thinking materials.
          </p>
          <p className="mt-4 text-white/65">
            We don't chase trends. We architect them. From sustainable fabrics
            to immersive digital experiences, ROYALE is fashion for those who
            move first.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-xl2 p-4 text-center">
                <p className="font-display text-2xl font-bold gold-text">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-white/55">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
