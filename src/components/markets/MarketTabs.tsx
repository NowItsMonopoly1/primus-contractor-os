// src/components/markets/MarketTabs.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  marketId: string;
};

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "chart", label: "Chart" },
  { id: "flows", label: "Flows" },
  { id: "liquidations", label: "Liquidations" },
];

export default function MarketTabs({ marketId }: Props) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 border-b border-[--primus-border-subtle] mb-6">
      {tabs.map((tab) => {
        const href = tab.id === "overview" ? `/markets/${marketId}` : `/markets/${marketId}/${tab.id}`;
        const isActive = pathname === href;

        return (
          <Link
            key={tab.id}
            href={href}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-medium transition-colors ${
              isActive
                ? "text-[--primus-pink] border-b-2 border-[--primus-pink]"
                : "text-[--primus-text-soft] hover:text-[--primus-text-main]"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
