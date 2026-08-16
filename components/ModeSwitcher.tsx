"use client";

import Link from "next/link";
import { MODE_LIST, MODES, ModeId } from "@/lib/catalog";

const accentText: Record<string, string> = {
  swift: "text-mode-swift border-mode-swift",
  bites: "text-mode-bites border-mode-bites",
  threads: "text-mode-threads border-mode-threads",
  glow: "text-mode-glow border-mode-glow",
};

export default function ModeSwitcher({ active }: { active: ModeId }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
      <Link
        href="/"
        className="shrink-0 font-mono text-xs px-3 py-1.5 rounded-full border border-void-line text-dim hover:text-bone"
      >
        ← home
      </Link>
      {MODE_LIST.map((id) => (
        <Link
          key={id}
          href={`/${id}`}
          className={`shrink-0 font-mono text-xs px-3 py-1.5 rounded-full border ${
            id === active ? accentText[id] : "border-void-line text-dim hover:text-bone"
          }`}
        >
          {MODES[id].label}
        </Link>
      ))}
    </div>
  );
}
