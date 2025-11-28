// src/app/markets/page.tsx
import Link from "next/link";
import PageShell from "@/src/components/layout/PageShell";
import SidebarMarkets from "@/src/components/markets/SidebarMarkets";
import { getAllMarkets } from "@/src/lib/markets/getMarket";

export const metadata = {
  title: "Markets | PrimusQuant",
};

export default function MarketsListPage() {
  const markets = getAllMarkets();

  return (
    <PageShell>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <SidebarMarkets />

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Header */}
          <header>
            <h1 className="text-2xl font-bold text-[--primus-text-main] uppercase tracking-wide mb-2">
              Markets
            </h1>
            <p className="text-sm text-[--primus-text-muted]">
              Real-time market snapshots with liquidation cascades and whale activity
            </p>
          </header>

          {/* Market Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {markets.map((market) => (
              <Link
                key={market.id}
                href={`/markets/${market.id}`}
                className="primus-panel p-5 hover:border-[--primus-pink] transition-all group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[--primus-text-main] group-hover:text-[--primus-pink] transition-colors">
                      {market.symbol}
                    </h3>
                    <p className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider">
                      {market.name}
                    </p>
                  </div>

                  {/* 24h Change */}
                  <div
                    className={`text-sm font-bold ${
                      market.change24h > 0 ? "text-[--primus-cyan]" : "text-[--primus-pink]"
                    }`}
                  >
                    {market.change24h > 0 ? "+" : ""}
                    {market.change24h.toFixed(2)}%
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="text-2xl font-bold text-[--primus-text-main]">
                    ${market.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: market.price < 1 ? 6 : 2 })}
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[--primus-border-subtle]">
                  <div>
                    <div className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider mb-1">
                      Volume 24h
                    </div>
                    <div className="text-xs text-[--primus-text-muted] font-medium">
                      ${(market.volume24h / 1000000).toFixed(0)}M
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider mb-1">
                      Market Cap
                    </div>
                    <div className="text-xs text-[--primus-text-muted] font-medium">
                      ${(market.marketCap / 1000000000).toFixed(2)}B
                    </div>
                  </div>
                </div>

                {/* Whale Activity Badge */}
                {market.whaleActivity && (
                  <div className="mt-3">
                    <span
                      className={`badge-soft ${
                        market.whaleActivity === "high"
                          ? "text-[--primus-pink] border-[--primus-pink]"
                          : market.whaleActivity === "medium"
                          ? "text-[--primus-cyan] border-[--primus-cyan]"
                          : "text-[--primus-text-soft] border-[--primus-border-subtle]"
                      }`}
                    >
                      {market.whaleActivity} whale activity
                    </span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
