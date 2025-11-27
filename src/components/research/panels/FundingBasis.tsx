'use client';

import { Download } from 'lucide-react';

export default function FundingBasis() {
  const fundingRates = [
    { exchange: 'Drift', rate: 0.0142, annualized: 15.2, sentiment: 'Long Bias' },
    { exchange: 'Mango', rate: 0.0138, annualized: 14.8, sentiment: 'Long Bias' },
    { exchange: 'Zeta', rate: 0.0151, annualized: 16.1, sentiment: 'Long Bias' },
    { exchange: '01', rate: 0.0129, annualized: 13.8, sentiment: 'Neutral' },
    { exchange: 'Phoenix', rate: 0.0145, annualized: 15.5, sentiment: 'Long Bias' },
    { exchange: 'Flash', rate: 0.0135, annualized: 14.4, sentiment: 'Long Bias' },
  ];

  const avgRate = fundingRates.reduce((sum, fr) => sum + fr.rate, 0) / fundingRates.length;
  const avgAnnualized = fundingRates.reduce((sum, fr) => sum + fr.annualized, 0) / fundingRates.length;

  return (
    <div className="relative">
      <button className="export-btn btn" title="Export Data">
        <Download size={14} />
      </button>

      {/* Summary KPIs */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="kpi-card">
          <div className="kpi-label">Avg Funding Rate</div>
          <div className="kpi-value positive">{(avgRate * 100).toFixed(3)}%</div>
          <div className="kpi-change neutral">8hr Rate</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Annualized APR</div>
          <div className="kpi-value positive">{avgAnnualized.toFixed(1)}%</div>
          <div className="kpi-change positive">▲ +2.3%</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Market Sentiment</div>
          <div className="kpi-value text-[--mint]">Long Bias</div>
          <div className="kpi-change neutral">6/6 Exchanges</div>
        </div>
      </div>

      {/* Funding Rates Table */}
      <table>
        <thead>
          <tr>
            <th>Exchange</th>
            <th className="text-right">8h Rate</th>
            <th className="text-right">Annualized</th>
            <th>Sentiment</th>
            <th className="text-right">24h Δ</th>
          </tr>
        </thead>
        <tbody>
          {fundingRates.map((fr, idx) => (
            <tr key={idx} className="cursor-pointer hover:bg-[--mint-10]">
              <td className="font-bold">{fr.exchange}</td>
              <td className="text-right font-mono positive">{(fr.rate * 100).toFixed(4)}%</td>
              <td className="text-right font-mono positive">{fr.annualized.toFixed(1)}%</td>
              <td>
                <span className="px-2 py-1 text-xs bg-[--mint-10] text-[--mint] rounded-[--radius]">
                  {fr.sentiment}
                </span>
              </td>
              <td className="text-right positive">+{(Math.random() * 0.5).toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Basis Trade Opportunity */}
      <div className="mt-6 p-4 border border-[--purple-20] bg-[--purple-20] rounded-[--radius-sm]">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-1">
              Cash & Carry Basis Trade
            </div>
            <div className="text-2xl font-bold text-[--purple]">14.8% APR</div>
            <div className="text-xs text-[--text-muted] mt-1">Risk-adjusted yield opportunity</div>
          </div>
          <button className="btn btn-primary">Execute Trade</button>
        </div>
      </div>
    </div>
  );
}
