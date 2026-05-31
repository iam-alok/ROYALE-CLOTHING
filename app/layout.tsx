import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Providers from '@/components/layout/Providers';
import Navbar from '@/components/layout/Navbar';
import CartDrawer from '@/components/cart/CartDrawer';
import SearchOverlay from '@/components/search/SearchOverlay';
import BackToTop from '@/components/ui/BackToTop';
import CursorGlow from '@/components/ui/CursorGlow';
import PageTransition from '@/components/layout/PageTransition';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ROYALE CLOTHING — Futuristic Luxury Fashion',
  description:
    'Premium futuristic fashion. Cinematic silhouettes, immersive 3D, and luxury streetwear for those who define the era.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <Providers>
          <CursorGlow />
          <Navbar />
          <CartDrawer />
          <SearchOverlay />
          <BackToTop />
          <PageTransition>{children}</PageTransition>
        </Providers>
      </body>
    </html>
  );
}
