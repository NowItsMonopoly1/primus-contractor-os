// src/components/compare/CompareSelector.tsx
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const ALL_SYMBOLS = ["SOL", "BTC", "ETH", "JUP", "RAY", "ORCA", "BONK", "WIF"];

export default function CompareSelector() {
  const params = useSearchParams();
  const router = useRouter();

  const initial = params.get("assets")
    ? params.get("assets")!.split(",")
    : ["SOL", "BTC"];

  const [selected, setSelected] = useState<string[]>(initial);

  useEffect(() => {
    const qs = new URLSearchParams(params.toString());
    qs.set("assets", selected.join(","));
    router.replace(`/compare?${qs.toString()}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  function toggle(symbol: string) {
    setSelected((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol].slice(0, 4)
    );
  }

  return (
    <div className="primus-panel px-3 py-2 flex flex-wrap gap-2 items-center">
      <span className="text-[11px] text-[--primus-text-soft] uppercase tracking-[0.16em]">
        Assets
      </span>
      {ALL_SYMBOLS.map((s) => {
        const active = selected.includes(s);
        return (
          <button
            key={s}
            onClick={() => toggle(s)}
            className={[
              "px-2 py-0.5 rounded-full text-[11px] border transition-colors",
              active
                ? "border-[--primus-pink] bg-[rgba(255,47,125,0.18)] text-[--primus-pink]"
                : "border-[rgba(255,255,255,0.08)] text-[--primus-text-muted] hover:text-[--primus-cyan] hover:border-[--primus-cyan]",
            ].join(" ")}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}
