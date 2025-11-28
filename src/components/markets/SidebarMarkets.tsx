// src/components/markets/SidebarMarkets.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { id: "all", label: "All Markets", count: 12 },
  { id: "layer1", label: "Layer 1", count: 4 },
  { id: "defi", label: "DeFi", count: 5 },
  { id: "meme", label: "Meme", count: 3 },
];

export default function SidebarMarkets() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-48 flex-shrink-0">
      <div className="primus-panel p-4 space-y-1">
        <h3 className="text-[10px] uppercase tracking-widest text-[--primus-text-soft] font-bold mb-3 px-2">
          Categories
        </h3>
        {categories.map((cat) => {
          const isActive = pathname.includes(cat.id) || (cat.id === "all" && pathname === "/markets");
          return (
            <Link
              key={cat.id}
              href={cat.id === "all" ? "/markets" : `/markets?category=${cat.id}`}
              className={`block px-2 py-1.5 text-xs rounded transition-colors ${
                isActive
                  ? "bg-[--primus-pink-soft] text-[--primus-pink]"
                  : "text-[--primus-text-muted] hover:text-[--primus-text-main] hover:bg-[--primus-bg-soft]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{cat.label}</span>
                <span className="text-[10px] opacity-60">{cat.count}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
