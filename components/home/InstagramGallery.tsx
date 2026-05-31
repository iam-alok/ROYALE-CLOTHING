'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const posts = [
  'photo-1515886657613-9f3515b0c78f',
  'photo-1539109136881-3be0616acf4b',
  'photo-1521577352947-9bb58764b69a',
  'photo-1487222477894-8943e31ef7b2',
  'photo-1504593811423-6dd665756598',
  'photo-1475180098004-ca77a66827be',
];

export default function InstagramGallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="@royaleclothing"
        title="Follow the Movement"
        subtitle="Tag #WearRoyale to be featured in our community gallery."
        align="center"
      />

      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {posts.map((id, i) => (
          <motion.a
            key={id}
            href="#"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative aspect-square overflow-hidden rounded-xl2"
          >
            <Image
              src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`}
              alt={`Instagram ${i + 1}`}
              fill
              sizes="(max-width: 768px) 33vw, 16vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-accent/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="white" />
              </svg>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
