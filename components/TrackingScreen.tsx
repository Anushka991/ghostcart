"use client";

import { useEffect, useRef, useState } from "react";
import { ModeId, MODES } from "@/lib/catalog";
import { useGhostStore } from "@/lib/store";

type TrackData = {
  stage: "placed" | "preparing" | "on_the_way" | "arriving" | "delivered";
  position: [number, number];
  waypoints: [number, number][];
  remainingMinutes: number;
  itemCount: number;
  total: number;
};

const stageCopy: Record<TrackData["stage"], string> = {
  placed: "Order placed",
  preparing: "Being packed (into nothing)",
  on_the_way: "On the way",
  arriving: "Arriving shortly",
  delivered: "Arrived — and vanished",
};

const accentStroke: Record<string, string> = {
  swift: "#B4FF39",
  bites: "#FF8A3D",
  threads: "#FF3D8A",
  glow: "#C9A6FF",
};

export default function TrackingScreen({
  mode,
  orderId,
  onClose,
}: {
  mode: ModeId;
  orderId: string;
  onClose: () => void;
}) {
  const [data, setData] = useState<TrackData | null>(null);
  const [dissolving, setDissolving] = useState(false);
  const completeOrder = useGhostStore((s) => s.completeOrder);
  const recorded = useRef(false);
  const accent = accentStroke[mode];

  useEffect(() => {
    let stop = false;
    async function poll() {
      const res = await fetch(`/api/track/${orderId}`);
      if (res.ok) {
        const json = await res.json();
        if (!stop) setData(json);
        if (json.stage === "delivered" && !recorded.current) {
          recorded.current = true;
          completeOrder({
            id: orderId,
            mode,
            itemCount: json.itemCount,
            total: json.total,
            placedAt: Date.now(),
          });
          setTimeout(() => setDissolving(true), 1200);
        }
      }
      if (!stop) setTimeout(poll, 1800);
    }
    poll();
    return () => {
      stop = true;
    };
  }, [orderId, mode, completeOrder]);

  const pathD = data
    ? `M ${data.waypoints.map(([x, y]) => `${x} ${y}`).join(" L ")}`
    : "";

  return (
    <div className="fixed inset-0 z-50 bg-void flex flex-col">
      <div className="flex items-center justify-between px-6 py-5">
        <div className="font-mono text-xs uppercase tracking-widest text-dim">
          Tracking &middot; {MODES[mode].courierLabel}
        </div>
        <button onClick={onClose} className="text-dim hover:text-bone text-sm">
          close
        </button>
      </div>

      <div className={`flex-1 flex flex-col items-center justify-center px-6 ${dissolving ? "animate-dissolve" : ""}`}>
        <svg viewBox="0 0 100 56" className="w-full max-w-lg mb-8">
          <path d={pathD} stroke="#232329" strokeWidth="0.6" fill="none" />
          {data && (
            <path
              d={pathD}
              stroke={accent}
              strokeWidth="0.6"
              fill="none"
              strokeDasharray="1000"
              strokeDashoffset={1000 - 1000 * (data ? dataFraction(data) : 0)}
              style={{ transition: "stroke-dashoffset 1.6s linear" }}
            />
          )}
          <circle cx="4" cy={data?.waypoints[0][1] ?? 28} r="1.6" fill="#8A8A93" />
          <circle cx="96" cy={data?.waypoints.at(-1)?.[1] ?? 28} r="1.6" fill="#8A8A93" />
          {data && (
            <g style={{ transition: "transform 1.6s linear" }} transform={`translate(${data.position[0]}, ${data.position[1]})`}>
              <circle r="2.2" fill={accent} className="animate-drift" />
            </g>
          )}
        </svg>

        <div className="text-center">
          <div className="font-display text-2xl font-bold mb-2">
            {data ? stageCopy[data.stage] : "Connecting..."}
          </div>
          {data && data.stage !== "delivered" && (
            <div className="text-dim font-mono text-sm">
              ETA {data.remainingMinutes} min &middot; {data.itemCount} item{data.itemCount > 1 ? "s" : ""} &middot; ₹0
              charged
            </div>
          )}
          {data && data.stage === "delivered" && (
            <div className="text-dim font-mono text-sm max-w-xs mx-auto">
              Nothing was delivered. ₹{data.total.toLocaleString("en-IN")} stayed in your account.
              Dopamine: delivered.
            </div>
          )}
        </div>
      </div>

      {data && data.stage === "delivered" && (
        <div className="px-6 pb-10">
          <button
            onClick={onClose}
            className="w-full max-w-lg mx-auto block bg-bone text-void font-mono font-semibold rounded-full py-3"
          >
            back to browsing
          </button>
        </div>
      )}
    </div>
  );
}

function dataFraction(data: TrackData) {
  const stageIndex: Record<TrackData["stage"], number> = {
    placed: 0.05,
    preparing: 0.2,
    on_the_way: 0.6,
    arriving: 0.92,
    delivered: 1,
  };
  return stageIndex[data.stage];
}
