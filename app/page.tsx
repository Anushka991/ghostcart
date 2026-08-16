import Link from "next/link";
import { MODES, MODE_LIST } from "@/lib/catalog";
import StatsStrip from "@/components/StatsStrip";

const accentText: Record<string, string> = {
  swift: "text-mode-swift",
  bites: "text-mode-bites",
  threads: "text-mode-threads",
  glow: "text-mode-glow",
};
const accentBorder: Record<string, string> = {
  swift: "hover:border-mode-swift",
  bites: "hover:border-mode-bites",
  threads: "hover:border-mode-threads",
  glow: "hover:border-mode-glow",
};

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-16 sm:py-24 max-w-5xl mx-auto">
      <div className="mb-2 font-mono text-xs tracking-widest text-dim uppercase">Order Confirmed. Nothing Sent.</div>
      <h1 className="font-display text-5xl sm:text-6xl font-bold leading-[1.05] mb-5">
        Buy the feeling.
        <br />
        Skip the bill.
      </h1>
      <p className="text-dim text-lg max-w-xl mb-12">
        GhostCart is a fake-shopping app. Browse real-looking carts across grocery, food, fashion
        and beauty, place an order, watch a courier that doesn&apos;t exist race toward you — and
        pay exactly ₹0. Built for the itch, not the impulse.
      </p>

      <StatsStrip />

      <div className="grid sm:grid-cols-2 gap-4">
        {MODE_LIST.map((id) => {
          const mode = MODES[id];
          return (
            <Link
              key={id}
              href={`/${id}`}
              className={`group rounded-card border border-void-line bg-void-soft p-6 transition-colors ${accentBorder[id]}`}
            >
              <div className={`font-mono text-xs uppercase tracking-widest mb-3 ${accentText[id]}`}>
                {mode.categories[0]} &middot; {mode.categories[1]}
              </div>
              <div className="font-display text-2xl font-bold mb-2">{mode.label}</div>
              <div className="text-dim text-sm mb-6">{mode.tagline}</div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-dim">
                  ETA {mode.etaMinutesRange[0]}–{mode.etaMinutesRange[1]} min (also fake)
                </span>
                <span className={`${accentText[id]} opacity-0 group-hover:opacity-100 transition-opacity`}>
                  browse →
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <footer className="mt-20 text-xs text-dim font-mono">
        open source &middot; nothing here ships &middot; nothing here costs money
      </footer>
    </main>
  );
}
