"use client";

import { useEffect, useState } from "react";
import { useGhostStore } from "@/lib/store";

export default function StatsStrip() {
  const [mounted, setMounted] = useState(false);
  const totalSaved = useGhostStore((s) => s.totalSaved);
  const streak = useGhostStore((s) => s.streak);
  const orders = useGhostStore((s) => s.history.length);

  useEffect(() => setMounted(true), []);
  if (!mounted || (totalSaved === 0 && orders === 0)) return null;

  const stats = [
    { label: "fake orders placed", value: orders },
    { label: "\u20b9 spent on nothing", value: `₹0` },
    { label: "\u20b9 kept in your pocket", value: `₹${totalSaved.toLocaleString("en-IN")}` },
    { label: "day streak", value: streak },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-14">
      {stats.map((s) => (
        <div key={s.label} className="rounded-card border border-void-line bg-void-soft px-4 py-3">
          <div className="font-mono text-xl text-bone">{s.value}</div>
          <div className="text-xs text-dim mt-1">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
