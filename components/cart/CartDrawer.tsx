'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { cartTotal } from '@/lib/cart';
import CartLineItem from './CartLineItem';
import CartSummary from './CartSummary';
import NeonButton from '@/components/ui/NeonButton';

export default function CartDrawer() {
  const isCartOpen = useStore((s) => s.isCartOpen);
  const closeCart = useStore((s) => s.closeCart);
  const items = useStore((s) => s.items);

  const total = cartTotal(items);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="glass-strong fixed right-0 top-0 z-[90] flex h-full w-full max-w-md flex-col p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-white">
                Your Bag{' '}
                <span className="text-sm text-white/50">({items.length})</span>
              </h2>
              <button
                aria-label="Close cart"
                onClick={closeCart}
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:bg-white/10"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <path d="M3 6h18M16 10a4 4 0 0 1-8 0" strokeLinecap="round" />
                  </svg>
                </div>
                <p className="text-white/70">Your bag is empty</p>
                <p className="mt-1 text-sm text-white/40">
                  Discover pieces worth the wait.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 rounded-full border border-white/15 px-6 py-2.5 text-sm text-white/80 hover:border-accent hover:text-white"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="hide-scrollbar -mr-2 mt-4 flex-1 overflow-y-auto pr-2">
                  {items.map((item) => (
                    <CartLineItem
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      item={item}
                    />
                  ))}
                </div>

                <div className="mt-4 space-y-4">
                  <CartSummary total={total} />
                  <NeonButton className="w-full" variant="solid">
                    Checkout
                  </NeonButton>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
