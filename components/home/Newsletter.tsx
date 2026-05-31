'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import NeonButton from '@/components/ui/NeonButton';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass relative overflow-hidden rounded-xl3 p-10 text-center sm:p-16"
      >
        <div className="pointer-events-none absolute inset-0 bg-lux-radial opacity-50" />

        <h2 className="relative font-display text-3xl font-bold text-white sm:text-5xl">
          Stay Ahead of the Drop
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-white/65">
          Subscribe for first access to launches, private sales, and ROYALE
          stories. No noise — only the future.
        </p>

        {submitted ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative mt-8 font-display text-lg gold-text"
          >
            You're in. Welcome to the Inner Circle. ✦
          </motion.p>
        ) : (
          <form
            onSubmit={submit}
            className="relative mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-accent"
            />
            <NeonButton type="submit" variant="solid">
              Subscribe
            </NeonButton>
          </form>
        )}
      </motion.div>
    </section>
  );
}
