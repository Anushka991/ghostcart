"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ModeId, Product } from "./catalog";

export type CartLine = {
  product: Product;
  mode: ModeId;
  qty: number;
};

export type CompletedOrder = {
  id: string;
  mode: ModeId;
  itemCount: number;
  total: number;
  placedAt: number;
};

type StoreState = {
  cart: CartLine[];
  activeOrderId: string | null;
  history: CompletedOrder[];
  streak: number;
  lastOrderDay: string | null;
  totalSaved: number;

  addToCart: (mode: ModeId, product: Product) => void;
  removeFromCart: (productId: string) => void;
  changeQty: (productId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: () => number;
  cartCount: () => number;

  setActiveOrder: (id: string | null) => void;
  completeOrder: (order: CompletedOrder) => void;
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export const useGhostStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      activeOrderId: null,
      history: [],
      streak: 0,
      lastOrderDay: null,
      totalSaved: 0,

      addToCart: (mode, product) =>
        set((state) => {
          const existing = state.cart.find((l) => l.product.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((l) =>
                l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l
              ),
            };
          }
          return { cart: [...state.cart, { product, mode, qty: 1 }] };
        }),

      removeFromCart: (productId) =>
        set((state) => ({ cart: state.cart.filter((l) => l.product.id !== productId) })),

      changeQty: (productId, delta) =>
        set((state) => ({
          cart: state.cart
            .map((l) => (l.product.id === productId ? { ...l, qty: l.qty + delta } : l))
            .filter((l) => l.qty > 0),
        })),

      clearCart: () => set({ cart: [] }),

      cartTotal: () => get().cart.reduce((sum, l) => sum + l.product.price * l.qty, 0),
      cartCount: () => get().cart.reduce((sum, l) => sum + l.qty, 0),

      setActiveOrder: (id) => set({ activeOrderId: id }),

      completeOrder: (order) =>
        set((state) => {
          const today = todayKey();
          const wasYesterdayOrToday = state.lastOrderDay === today;
          const nextStreak = wasYesterdayOrToday ? state.streak : state.streak + 1;
          return {
            history: [order, ...state.history].slice(0, 50),
            totalSaved: state.totalSaved + order.total,
            streak: nextStreak,
            lastOrderDay: today,
            cart: [],
            activeOrderId: null,
          };
        }),
    }),
    { name: "ghostcart-storage" }
  )
);
