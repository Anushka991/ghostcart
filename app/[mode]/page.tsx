"use client";

import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { MODES, MODE_LIST, ModeId } from "@/lib/catalog";
import ModeSwitcher from "@/components/ModeSwitcher";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import TrackingScreen from "@/components/TrackingScreen";

export default function ModePage() {
  const params = useParams<{ mode: string }>();
  const modeId = params.mode as ModeId;
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  if (!MODE_LIST.includes(modeId)) {
    notFound();
  }

  const mode = MODES[modeId];

  return (
    <main className="min-h-screen px-6 py-8 max-w-5xl mx-auto pb-32">
      <ModeSwitcher active={modeId} />

      <div className="mt-6 mb-8">
        <h1 className="font-display text-3xl font-bold mb-1">{mode.label}</h1>
        <p className="text-dim text-sm">{mode.tagline}</p>
      </div>

      <div className="flex gap-2 overflow-x-auto mb-8 -mx-1 px-1">
        {mode.categories.map((c) => (
          <span
            key={c}
            className="shrink-0 text-xs font-mono px-3 py-1.5 rounded-full border border-void-line text-dim"
          >
            {c}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {mode.products.map((p) => (
          <ProductCard key={p.id} product={p} mode={modeId} />
        ))}
      </div>

      <CartDrawer mode={modeId} onOrderPlaced={(id) => setTrackingOrderId(id)} />

      {trackingOrderId && (
        <TrackingScreen mode={modeId} orderId={trackingOrderId} onClose={() => setTrackingOrderId(null)} />
      )}
    </main>
  );
}
