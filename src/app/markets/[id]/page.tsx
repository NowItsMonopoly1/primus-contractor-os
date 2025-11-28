// src/app/markets/[id]/page.tsx
import { notFound } from "next/navigation";
import PageShell from "@/src/components/layout/PageShell";
import MarketTabs from "@/src/components/markets/MarketTabs";
import { getMarketSnapshot } from "@/src/lib/markets/getMarket";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const market = getMarketSnapshot(id);
  if (!market) return { title: "Market Not Found" };
  return { title: `${market.symbol} | PrimusQuant` };
}

export default async function MarketDetailPage({ params }: Props) {
  const { id } = await params;
  const market = getMarketSnapshot(id);
  if (!market) notFound();

  const changeColor = market.change24h > 0 ? "text-[--primus-cyan]" : "text-[--primus-pink]";

  return (
    <PageShell>
      <div className="space-y-6">
        {/* Market Header */}
        <header className="primus-panel p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-[--primus-text-main] uppercase tracking-wide mb-1">
                {market.symbol}
              </h1>
              <p className="text-sm text-[--primus-text-muted]">{market.name}</p>
            </div>

            {/* Category Badge */}
            <span className="badge-soft text-[--primus-text-soft] bg-[--primus-bg-soft]">
              {market.category}
            </span>
          </div>

          {/* Price Section */}
          <div className="flex items-baseline gap-4 mb-6">
            <div className="text-5xl font-bold text-[--primus-text-main]">
              ${market.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: market.price < 1 ? 6 : 2 })}
            </div>
            <div className={`text-2xl font-bold ${changeColor}`}>
              {market.change24h > 0 ? "+" : ""}
              {market.change24h.toFixed(2)}%
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-4 pt-4 border-t border-[--primus-border-subtle]">
            <StatBox
              label="Volume 24h"
              value={`$${(market.volume24h / 1000000).toFixed(0)}M`}
            />
            <StatBox
              label="Market Cap"
              value={`$${(market.marketCap / 1000000000).toFixed(2)}B`}
            />
            {market.liquidations24h && (
              <StatBox
                label="Liquidations 24h"
                value={`$${(market.liquidations24h / 1000000).toFixed(1)}M`}
                highlight
              />
            )}
            {market.whaleActivity && (
              <StatBox
                label="Whale Activity"
                value={market.whaleActivity.toUpperCase()}
                highlight={market.whaleActivity === "high"}
              />
            )}
          </div>
        </header>

        {/* Tabs */}
        <MarketTabs marketId={id} />

        {/* Overview Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Price Action Panel */}
          <div className="primus-panel p-5">
            <h3 className="text-sm font-bold text-[--primus-text-main] uppercase tracking-wide mb-4">
              Price Action
            </h3>
            <div className="space-y-3">
              <PriceMetric label="Current Price" value={`$${market.price.toFixed(2)}`} />
              <PriceMetric
                label="24h Change"
                value={`${market.change24h > 0 ? "+" : ""}${market.change24h.toFixed(2)}%`}
                color={changeColor}
              />
              <PriceMetric label="24h High" value="$148.92" />
              <PriceMetric label="24h Low" value="$137.45" />
              <PriceMetric label="7d Change" value="+12.34%" color="text-[--primus-cyan]" />
              <PriceMetric label="30d Change" value="-4.56%" color="text-[--primus-pink]" />
            </div>
          </div>

          {/* Market Signals */}
          <div className="primus-panel p-5">
            <h3 className="text-sm font-bold text-[--primus-text-main] uppercase tracking-wide mb-4">
              Market Signals
            </h3>
            <div className="space-y-3">
              <SignalItem
                timestamp="2h ago"
                signal="Large accumulation detected"
                sentiment="positive"
              />
              <SignalItem
                timestamp="5h ago"
                signal="Funding rate spike +0.08%"
                sentiment="neutral"
              />
              <SignalItem
                timestamp="8h ago"
                signal="Whale wallet sold 2.4M tokens"
                sentiment="negative"
              />
              <SignalItem
                timestamp="12h ago"
                signal="Exchange inflows increasing"
                sentiment="negative"
              />
              <SignalItem
                timestamp="1d ago"
                signal="Smart money buying dip"
                sentiment="positive"
              />
            </div>
          </div>
        </div>

        {/* Liquidation Heatmap Placeholder */}
        {market.liquidations24h && (
          <div className="primus-panel p-6">
            <h3 className="text-sm font-bold text-[--primus-text-main] uppercase tracking-wide mb-4">
              Liquidation Heatmap
            </h3>
            <div className="h-48 flex items-center justify-center border border-[--primus-border-subtle] rounded bg-[--primus-bg-soft]">
              <p className="text-xs text-[--primus-text-soft]">
                Chart component placeholder • ${(market.liquidations24h / 1000000).toFixed(1)}M liquidated in 24h
              </p>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}

function StatBox({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <div className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider mb-1">
        {label}
      </div>
      <div
        className={`text-lg font-bold ${
          highlight ? "text-[--primus-pink]" : "text-[--primus-text-main]"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function PriceMetric({
  label,
  value,
  color = "text-[--primus-text-main]",
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex items-center justify-between text-xs pb-3 border-b border-[--primus-border-subtle] last:border-0 last:pb-0">
      <span className="text-[--primus-text-soft]">{label}</span>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  );
}

function SignalItem({
  timestamp,
  signal,
  sentiment,
}: {
  timestamp: string;
  signal: string;
  sentiment: "positive" | "negative" | "neutral";
}) {
  const colorClass =
    sentiment === "positive"
      ? "text-[--primus-cyan]"
      : sentiment === "negative"
      ? "text-[--primus-pink]"
      : "text-[--primus-text-muted]";

  return (
    <div className="flex items-start gap-3 pb-3 border-b border-[--primus-border-subtle] last:border-0 last:pb-0">
      <div className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider w-16 flex-shrink-0">
        {timestamp}
      </div>
      <div className={`flex-1 text-xs ${colorClass}`}>{signal}</div>
    </div>
  );
}
