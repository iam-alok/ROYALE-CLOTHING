'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useScrolled } from '@/hooks/useScrolled';
import { useStore } from '@/store/useStore';
import { useHydrated } from '@/hooks/useHydrated';
import { cartUnits } from '@/lib/cart';
import MobileMenu from './MobileMenu';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Men', href: '/men' },
  { label: 'Women', href: '/women' },
  { label: 'Boys', href: '/boys' },
  { label: 'Girls', href: '/girls' },
  { label: 'Kids', href: '/kids' },
  { label: 'Trending', href: '/men?sort=featured' },
  { label: 'New Arrivals', href: '/women?sort=featured' },
];

export default function Navbar() {
  const scrolled = useScrolled(10);
  const items = useStore((s) => s.items);
  const openCart = useStore((s) => s.openCart);
  const openSearch = useStore((s) => s.openSearch);
  const openMenu = useStore((s) => s.openMenu);
  const hydrated = useHydrated();

  const count = hydrated ? cartUnits(items) : 0;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-strong border-b border-white/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <span className="font-display text-lg font-bold tracking-[0.2em] text-white sm:text-xl">
              ROYALE
            </span>
            <span className="hidden font-display text-lg font-bold tracking-[0.2em] gold-text sm:inline">
              CLOTHING
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="group relative text-sm font-medium text-white/75 transition-colors hover:text-white"
                >
                  <span className="transition-[text-shadow] duration-300 group-hover:text-glow">
                    {link.label}
                  </span>
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent-gradient transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              aria-label="Search"
              onClick={openSearch}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
              </svg>
            </button>

            <button
              aria-label="Cart"
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18M16 10a4 4 0 0 1-8 0" strokeLinecap="round" />
              </svg>
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-gradient px-1 text-[10px] font-bold text-white shadow-neon">
                  {count}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              aria-label="Open menu"
              onClick={openMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu links={NAV_LINKS} />
    </>
  );
}
