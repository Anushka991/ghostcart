"use client";

import { useState } from "react";
import { ModeId } from "@/lib/catalog";
import { useGhostStore } from "@/lib/store";

const accentBg: Record<string, string> = {
  swift: "bg-mode-swift text-void",
  bites: "bg-mode-bites text-void",
  threads: "bg-mode-threads text-void",
  glow: "bg-mode-glow text-void",
};

export default function CartDrawer({
  mode,
  onOrderPlaced,
}: {
  mode: ModeId;
  onOrderPlaced: (orderId: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [placing, setPlacing] = useState(false);
  const cart = useGhostStore((s) => s.cart);
  const changeQty = useGhostStore((s) => s.changeQty);
  const removeFromCart = useGhostStore((s) => s.removeFromCart);
  const cartTotal = useGhostStore((s) => s.cartTotal());
  const cartCount = useGhostStore((s) => s.cartCount());

  async function placeOrder() {
    setPlacing(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, itemCount: cartCount, total: cartTotal }),
      });
      const data = await res.json();
      if (res.ok) {
        setOpen(false);
        onOrderPlaced(data.id);
      }
    } finally {
      setPlacing(false);
    }
  }

  if (cartCount === 0) return null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-30 ${accentBg[mode]} rounded-full px-6 py-3 font-mono text-sm font-semibold shadow-xl flex items-center gap-3`}
      >
        <span>{cartCount} item{cartCount > 1 ? "s" : ""}</span>
        <span className="opacity-50">|</span>
        <span>₹{cartTotal}</span>
        <span>view cart →</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <div className="relative w-full sm:max-w-md bg-void-soft border border-void-line rounded-t-2xl sm:rounded-card p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-xl">Your cart</h3>
              <button onClick={() => setOpen(false)} className="text-dim hover:text-bone">
                ✕
              </button>
            </div>

            <div className="space-y-3 mb-6">
              {cart.map((line) => (
                <div key={line.product.id} className="flex items-center gap-3">
                  <div className="text-2xl">{line.product.emoji}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{line.product.name}</div>
                    <div className="text-xs font-mono text-dim">₹{line.product.price} each</div>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-sm">
                    <button
                      onClick={() => changeQty(line.product.id, -1)}
                      className="w-7 h-7 rounded-full border border-void-line hover:border-bone"
                    >
                      −
                    </button>
                    <span className="w-4 text-center">{line.qty}</span>
                    <button
                      onClick={() => changeQty(line.product.id, 1)}
                      className="w-7 h-7 rounded-full border border-void-line hover:border-bone"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-void-line pt-4 mb-6">
              <div className="flex justify-between font-mono text-sm text-dim mb-1">
                <span>Item total</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between font-mono text-sm text-dim mb-1">
                <span>Delivery fee</span>
                <span>₹0 (imaginary)</span>
              </div>
              <div className="flex justify-between font-mono font-semibold text-base mt-2">
                <span>You&apos;ll actually pay</span>
                <span>₹0</span>
              </div>
            </div>

            <button
              onClick={placeOrder}
              disabled={placing}
              className={`w-full ${accentBg[mode]} font-mono font-semibold rounded-full py-3 disabled:opacity-60`}
            >
              {placing ? "Placing order..." : "Place fake order"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
