'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const cats = [
  {
    slug: 'men',
    label: 'Men',
    img: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'women',
    label: 'Women',
    img: 'https://images.unsplash.com/photo-1485231183945-fffde7cc051e?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'boys',
    label: 'Boys',
    img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'girls',
    label: 'Girls',
    img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'kids',
    label: 'Kids',
    img: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80',
  },
];

export default function PremiumCategories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Curated Collections"
        title="Premium Categories"
        subtitle="Five worlds of design. One uncompromising standard."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {cats.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={i === 0 ? 'col-span-2 md:col-span-1' : ''}
          >
            <Link
              href={`/${cat.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-xl2"
            >
              <Image
                src={cat.img}
                alt={cat.label}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-xl font-bold text-white">
                  {cat.label}
                </h3>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-white/70 transition-colors group-hover:text-accent">
                  Shop now →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
