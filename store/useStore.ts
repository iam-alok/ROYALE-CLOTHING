import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { safeStorage } from '@/lib/persistence';
import * as cart from '@/lib/cart';
import * as wl from '@/lib/wishlist';
import type { Product, CartItem } from '@/types';

interface StoreState {
  // persisted
  items: CartItem[];
  wishlist: string[];

  // transient UI (not persisted)
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMenuOpen: boolean;

  // cart actions
  addToCart: (p: Product, size: string, color: string, qty?: number) => void;
  removeFromCart: (id: string, size: string, color: string) => void;
  incrementQty: (id: string, size: string, color: string) => void;
  decrementQty: (id: string, size: string, color: string) => void;
  clearCart: () => void;

  // wishlist
  toggleWishlist: (id: string) => void;

  // UI
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMenu: () => void;
  closeMenu: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      items: [],
      wishlist: [],
      isCartOpen: false,
      isSearchOpen: false,
      isMenuOpen: false,

      addToCart: (p, size, color, qty = 1) =>
        set((s) => ({ items: cart.addItem(s.items, p, size, color, qty) })),
      removeFromCart: (id, size, color) =>
        set((s) => ({ items: cart.removeItem(s.items, id, size, color) })),
      incrementQty: (id, size, color) =>
        set((s) => ({ items: cart.incQty(s.items, id, size, color) })),
      decrementQty: (id, size, color) =>
        set((s) => ({ items: cart.decQty(s.items, id, size, color) })),
      clearCart: () => set({ items: [] }),

      toggleWishlist: (id) =>
        set((s) => ({ wishlist: wl.toggle(s.wishlist, id) })),

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),
      openMenu: () => set({ isMenuOpen: true }),
      closeMenu: () => set({ isMenuOpen: false }),
    }),
    {
      name: 'royale-cart',
      storage: createJSONStorage(() => safeStorage),
      partialize: (s) => ({ items: s.items, wishlist: s.wishlist }),
    }
  )
);
