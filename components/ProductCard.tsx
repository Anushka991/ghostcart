"use client";

import { Product, ModeId } from "@/lib/catalog";
import { useGhostStore } from "@/lib/store";

const accentBg: Record<string, string> = {
  swift: "bg-mode-swift text-void",
  bites: "bg-mode-bites text-void",
  threads: "bg-mode-threads text-void",
  glow: "bg-mode-glow text-void",
};

export default function ProductCard({ product, mode }: { product: Product; mode: ModeId }) {
  const addToCart = useGhostStore((s) => s.addToCart);
  const line = useGhostStore((s) => s.cart.find((l) => l.product.id === product.id));

  return (
    <div className="rounded-card border border-void-line bg-void-soft p-4 flex flex-col">
      <div className="text-4xl mb-3">{product.emoji}</div>
      {product.tag && (
        <div className="text-[10px] font-mono uppercase tracking-wide text-dim mb-1">{product.tag}</div>
      )}
      <div className="font-medium text-sm mb-1 leading-snug">{product.name}</div>
      {product.unit && <div className="text-xs text-dim mb-2">{product.unit}</div>}
      <div className="text-xs text-dim mb-3">
        ★ {product.rating} <span className="opacity-60">({product.reviews.toLocaleString("en-IN")})</span>
      </div>

      <div className="mt-auto flex items-center justify-between">
        <div className="font-mono">
          <span className="text-bone">₹{product.price}</span>
          {product.mrp && <span className="text-dim line-through text-xs ml-1">₹{product.mrp}</span>}
        </div>

        {line ? (
          <button
            onClick={() => addToCart(mode, product)}
            className={`text-xs font-mono px-3 py-1.5 rounded-full ${accentBg[mode]} font-semibold`}
          >
            +{line.qty}
          </button>
        ) : (
          <button
            onClick={() => addToCart(mode, product)}
            className="text-xs font-mono px-3 py-1.5 rounded-full border border-void-line hover:border-bone transition-colors"
          >
            ADD
          </button>
        )}
      </div>
    </div>
  );
}
