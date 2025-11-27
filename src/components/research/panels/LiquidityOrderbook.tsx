'use client';

import { Download, Layers } from 'lucide-react';

export default function LiquidityOrderbook() {
  const liquidityDepth = [
    { exchange: 'Jupiter', bid: 42.8, ask: 38.2, spread: 0.08, volume24h: 1850 },
    { exchange: 'Orca', bid: 28.5, ask: 26.1, spread: 0.12, volume24h: 920 },
    { exchange: 'Raydium', bid: 35.2, ask: 31.8, spread: 0.10, volume24h: 1420 },
    { exchange: 'Drift', bid: 18.9, ask: 17.3, spread: 0.15, volume24h: 680 },
    { exchange: 'Phoenix', bid: 22.1, ask: 20.4, spread: 0.11, volume24h: 780 },
  ];

  const totalBidLiquidity = liquidityDepth.reduce((sum, l) => sum + l.bid, 0);
  const totalAskLiquidity = liquidityDepth.reduce((sum, l) => sum + l.ask, 0);
  const avgSpread = liquidityDepth.reduce((sum, l) => sum + l.spread, 0) / liquidityDepth.length;

  return (
    <div className="relative">
      <button className="export-btn btn" title="Export Data">
        <Download size={14} />
      </button>

      {/* Summary KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="kpi-card">
          <div className="kpi-label">Bid Liquidity ±2%</div>
          <div className="kpi-value positive">${totalBidLiquidity.toFixed(1)}M</div>
          <div className="kpi-change positive">▲ +12.3%</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Ask Liquidity ±2%</div>
          <div className="kpi-value">${totalAskLiquidity.toFixed(1)}M</div>
          <div className="kpi-change positive">▲ +8.7%</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Avg Spread</div>
          <div className="kpi-value text-[--mint]">{(avgSpread * 100).toFixed(2)}%</div>
          <div className="kpi-change positive">Tight</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Liquidity Score</div>
          <div className="kpi-value text-[--mint]">9.2/10</div>
          <div className="kpi-change positive">Excellent</div>
        </div>
      </div>

      {/* Liquidity Depth by Exchange */}
      <div className="mb-4 text-xs uppercase tracking-wider text-[--text-muted]">
        Liquidity Depth by Exchange (±2% Price Impact)
      </div>
      <table>
        <thead>
          <tr>
            <th>Exchange</th>
            <th className="text-right">Bid Side</th>
            <th className="text-right">Ask Side</th>
            <th className="text-right">Spread</th>
            <th className="text-right">24h Volume</th>
            <th className="text-right">Depth Ratio</th>
          </tr>
        </thead>
        <tbody>
          {liquidityDepth.map((liq, idx) => {
            const depthRatio = (liq.bid / liq.ask).toFixed(2);
            return (
              <tr key={idx} className="cursor-pointer hover:bg-[--mint-10]">
                <td className="font-bold">{liq.exchange}</td>
                <td className="text-right font-mono positive">${liq.bid.toFixed(1)}M</td>
                <td className="text-right font-mono">${liq.ask.toFixed(1)}M</td>
                <td className="text-right font-mono text-[--mint]">{(liq.spread * 100).toFixed(2)}%</td>
                <td className="text-right font-mono">${liq.volume24h}M</td>
                <td className="text-right font-mono">
                  <span
                    className={
                      parseFloat(depthRatio) > 1.1
                        ? 'positive'
                        : parseFloat(depthRatio) < 0.9
                        ? 'negative'
                        : 'neutral'
                    }
                  >
                    {depthRatio}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Large Order Impact Calculator */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="p-4 border border-[--border] rounded-[--radius-sm]">
          <div className="flex items-center gap-2 mb-3">
            <Layers size={16} className="text-[--mint]" />
            <div className="text-xs uppercase tracking-wider text-[--text-muted]">
              $1M Buy Order Impact
            </div>
          </div>
          <div className="text-2xl font-bold text-[--text]">+0.34%</div>
          <div className="text-xs text-[--text-muted] mt-1">Price slippage estimate</div>
        </div>

        <div className="p-4 border border-[--border] rounded-[--radius-sm]">
          <div className="flex items-center gap-2 mb-3">
            <Layers size={16} className="text-[--red]" />
            <div className="text-xs uppercase tracking-wider text-[--text-muted]">
              $1M Sell Order Impact
            </div>
          </div>
          <div className="text-2xl font-bold text-[--text]">-0.41%</div>
          <div className="text-xs text-[--text-muted] mt-1">Price slippage estimate</div>
        </div>
      </div>

      {/* Orderbook Imbalance Indicator */}
      <div className="mt-4 p-4 border border-[--border] rounded-[--radius-sm]">
        <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-3">
          Orderbook Imbalance (Bid/Ask Ratio)
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-3 bg-[--bg] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[--red] via-[--data-neutral] to-[--mint]" style={{ width: '62%' }} />
          </div>
          <span className="text-sm font-bold text-[--mint]">{(totalBidLiquidity / totalAskLiquidity).toFixed(2)}</span>
          <span className="text-xs uppercase text-[--text-muted]">Buy Pressure</span>
        </div>
      </div>
    </div>
  );
}
