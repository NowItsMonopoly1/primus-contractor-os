'use client';

import { Download, TrendingUp } from 'lucide-react';

const FUNDING_DATA = [
  {
    exchange: 'Drift',
    rate: 0.0147,
    oi: 428.5,
    weight: 0.35,
    annualized: 15.8,
    trend: 'up',
  },
  {
    exchange: 'Jupiter Perps',
    rate: 0.0139,
    oi: 312.8,
    weight: 0.26,
    annualized: 14.9,
    trend: 'up',
  },
  {
    exchange: 'Kamino',
    rate: 0.0151,
    oi: 245.2,
    weight: 0.20,
    annualized: 16.2,
    trend: 'up',
  },
  {
    exchange: 'Mango',
    rate: 0.0142,
    oi: 156.9,
    weight: 0.13,
    annualized: 15.2,
    trend: 'neutral',
  },
  {
    exchange: 'Zeta',
    rate: 0.0135,
    oi: 78.4,
    weight: 0.06,
    annualized: 14.5,
    trend: 'up',
  },
];

export default function FundingEdge() {
  const exportCSV = () => {
    const csv = [
      ['Exchange', 'Rate', 'Open Interest', 'Weight', 'Annualized', 'Trend'].join(','),
      ...FUNDING_DATA.map((f) =>
        [f.exchange, f.rate, f.oi, f.weight, f.annualized, f.trend].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `funding-edge-${Date.now()}.csv`;
    a.click();
  };

  // Calculate OI-weighted funding rate
  const weightedRate = FUNDING_DATA.reduce((sum, f) => sum + f.rate * f.weight, 0);
  const weightedAnnualized = FUNDING_DATA.reduce((sum, f) => sum + f.annualized * f.weight, 0);
  const totalOI = FUNDING_DATA.reduce((sum, f) => sum + f.oi, 0);

  return (
    <div className="relative">
      <button onClick={exportCSV} className="export-btn btn" title="Export CSV">
        <Download size={14} />
        <span className="ml-2">CSV</span>
      </button>

      {/* Summary KPIs */}
      <div className="kpi-grid mb-6">
        <div className="kpi-card">
          <div className="kpi-label">OI-Weighted 8h Rate</div>
          <div className="kpi-value positive">{(weightedRate * 100).toFixed(4)}%</div>
          <div className="kpi-change positive">▲ +0.0021%</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Weighted Annualized</div>
          <div className="kpi-value positive">{weightedAnnualized.toFixed(2)}%</div>
          <div className="kpi-change positive">▲ +1.8%</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Total Open Interest</div>
          <div className="kpi-value">${totalOI.toFixed(1)}M</div>
          <div className="kpi-change positive">▲ +12.4%</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Market Bias</div>
          <div className="kpi-value text-[--cyan]">LONG</div>
          <div className="kpi-change positive">Strong conviction</div>
        </div>
      </div>

      {/* Funding Rates Table */}
      <div className="mb-4 text-xs uppercase tracking-wider text-[--text-muted]">
        Perpetual Funding Rates (OI-Weighted)
      </div>

      <table>
        <thead>
          <tr>
            <th>Exchange</th>
            <th className="text-right">8h Rate</th>
            <th className="text-right">Annualized</th>
            <th className="text-right">Open Interest</th>
            <th className="text-right">OI Weight</th>
            <th>Trend (24h)</th>
            <th className="text-right">Next Payment</th>
          </tr>
        </thead>
        <tbody>
          {FUNDING_DATA.map((fund, idx) => (
            <tr key={idx} className="cursor-pointer hover:bg-[--red-10]">
              <td className="font-bold">{fund.exchange}</td>
              <td className="text-right font-mono positive">
                {(fund.rate * 100).toFixed(4)}%
              </td>
              <td className="text-right font-mono positive">{fund.annualized.toFixed(2)}%</td>
              <td className="text-right font-mono">${fund.oi.toFixed(1)}M</td>
              <td className="text-right font-mono text-[--text-muted]">
                {(fund.weight * 100).toFixed(1)}%
              </td>
              <td>
                {fund.trend === 'up' ? (
                  <span className="flex items-center gap-1 positive">
                    <TrendingUp size={12} /> Rising
                  </span>
                ) : (
                  <span className="neutral">Stable</span>
                )}
              </td>
              <td className="text-right text-[--text-muted] text-xs">
                {Math.floor(Math.random() * 7) + 1}h {Math.floor(Math.random() * 60)}m
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Basis Trade Opportunity */}
      <div className="mt-6 p-6 border-2 border-[--cyan] bg-[rgba(0,212,255,0.1)] rounded-[--radius-sm]">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="text-xs uppercase tracking-wider text-[--cyan] mb-2 font-bold">
              💰 CASH & CARRY ARBITRAGE OPPORTUNITY
            </div>
            <div className="text-3xl font-bold text-[--cyan] mb-2">
              {weightedAnnualized.toFixed(2)}% APR
            </div>
            <div className="text-sm text-[--text-muted] mb-4">
              Risk-free yield: Long spot SOL + Short perps at weighted funding rate
            </div>
            <div className="grid grid-cols-3 gap-4 text-xs">
              <div>
                <div className="text-[--text-muted] mb-1">Capital Required</div>
                <div className="font-mono font-bold">$10,000</div>
              </div>
              <div>
                <div className="text-[--text-muted] mb-1">Expected Monthly</div>
                <div className="font-mono font-bold positive">+$128</div>
              </div>
              <div>
                <div className="text-[--text-muted] mb-1">Risk Score</div>
                <div className="font-mono font-bold text-[--cyan]">2.1/10</div>
              </div>
            </div>
          </div>
          <button className="btn btn-primary text-base px-8 h-12">Execute Trade</button>
        </div>
      </div>

      {/* Historical Context */}
      <div className="mt-4 p-4 bg-[--bg] border border-[--border] rounded-[--radius-sm]">
        <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-3">
          Historical Context
        </div>
        <div className="grid grid-cols-4 gap-4 text-xs">
          <div>
            <div className="text-[--text-muted] mb-1">7d Avg Rate</div>
            <div className="font-mono">0.0141%</div>
          </div>
          <div>
            <div className="text-[--text-muted] mb-1">30d High</div>
            <div className="font-mono positive">0.0189%</div>
          </div>
          <div>
            <div className="text-[--text-muted] mb-1">30d Low</div>
            <div className="font-mono negative">0.0087%</div>
          </div>
          <div>
            <div className="text-[--text-muted] mb-1">Percentile</div>
            <div className="font-mono text-[--cyan]">78th</div>
          </div>
        </div>
      </div>
    </div>
  );
}
