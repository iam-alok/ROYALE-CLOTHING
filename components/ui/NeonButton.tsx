'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface NeonButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'solid' | 'outline' | 'gold';
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export default function NeonButton({
  children,
  onClick,
  variant = 'solid',
  className = '',
  type = 'button',
  ariaLabel,
}: NeonButtonProps) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent/60';

  const variants: Record<string, string> = {
    solid:
      'bg-accent-gradient text-white shadow-neon hover:shadow-neon-strong',
    outline:
      'border border-white/20 text-white/90 hover:border-accent hover:text-white hover:shadow-neon',
    gold: 'bg-gold-gradient text-black shadow-gold hover:shadow-gold',
  };

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
