import Link from 'next/link';

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'Men', href: '/men' },
      { label: 'Women', href: '/women' },
      { label: 'Boys', href: '/boys' },
      { label: 'Girls', href: '/girls' },
      { label: 'Kids', href: '/kids' },
    ],
  },
  {
    title: 'Brand',
    links: [
      { label: 'Our Story', href: '/' },
      { label: 'Sustainability', href: '/' },
      { label: 'Careers', href: '/' },
      { label: 'Press', href: '/' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Shipping', href: '/' },
      { label: 'Returns', href: '/' },
      { label: 'Size Guide', href: '/' },
      { label: 'Contact', href: '/' },
    ],
  },
];

const socials = ['Instagram', 'TikTok', 'X', 'Pinterest'];

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2">
            <h3 className="font-display text-2xl font-bold tracking-[0.2em] text-white">
              ROYALE <span className="gold-text">CLOTHING</span>
            </h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Futuristic luxury fashion engineered for the bold. Designed in the
              now, dressed for the future.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xs text-white/70 transition-colors hover:border-accent hover:text-white hover:shadow-neon"
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-accent/80">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} ROYALE CLOTHING. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-white/70">Privacy</Link>
            <Link href="/" className="hover:text-white/70">Terms</Link>
            <Link href="/" className="hover:text-white/70">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
