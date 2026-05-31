'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import RatingStars from '@/components/product/RatingStars';
import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Loved Worldwide"
        title="What They're Saying"
        align="center"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass flex flex-col rounded-xl2 p-6"
          >
            <RatingStars rating={t.rating} showValue={false} />
            <p className="mt-4 flex-1 text-sm leading-relaxed text-white/75">
              “{t.quote}”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full">
                <Image src={t.avatar} alt={t.author} fill sizes="44px" className="object-cover" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{t.author}</p>
                <p className="text-xs text-white/50">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
