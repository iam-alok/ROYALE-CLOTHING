'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

interface MobileMenuProps {
  links: { label: string; href: string }[];
}

export default function MobileMenu({ links }: MobileMenuProps) {
  const isMenuOpen = useStore((s) => s.isMenuOpen);
  const closeMenu = useStore((s) => s.closeMenu);
  const openSearch = useStore((s) => s.openSearch);
  const openCart = useStore((s) => s.openCart);

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="glass-strong fixed right-0 top-0 z-[70] flex h-full w-[80%] max-w-sm flex-col p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold tracking-[0.2em] gold-text">
                ROYALE
              </span>
              <button
                aria-label="Close menu"
                onClick={closeMenu}
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:bg-white/10"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <ul className="mt-10 flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="block rounded-xl px-4 py-3 font-display text-xl text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto flex gap-3 pt-6">
              <button
                onClick={() => {
                  closeMenu();
                  openSearch();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-sm text-white/80 hover:border-accent hover:text-white"
              >
                Search
              </button>
              <button
                onClick={() => {
                  closeMenu();
                  openCart();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent-gradient py-3 text-sm font-semibold text-white shadow-neon"
              >
                Cart
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
