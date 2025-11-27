'use client';

import { Download, TrendingUp, TrendingDown } from 'lucide-react';

export default function SmartMoneyFlows() {
  const whaleFlows = [
    {
      wallet: '7xKXt...9xYZ',
      type: 'Accumulation',
      amount: 125000,
      usdValue: 23.1,
      timestamp: '2m ago',
      action: 'BUY',
    },
    {
      wallet: '9kPLm...4aBC',
      type: 'Distribution',
      amount: -87500,
      usdValue: 16.2,
      timestamp: '8m ago',
      action: 'SELL',
    },
    {
      wallet: '3dQRt...7nOP',
      type: 'Accumulation',
      amount: 210000,
      usdValue: 38.9,
      timestamp: '12m ago',
      action: 'BUY',
    },
    {
      wallet: '5vWXy...2kLM',
      type: 'Accumulation',
      amount: 98000,
      usdValue: 18.1,
      timestamp: '15m ago',
      action: 'BUY',
    },
    {
      wallet: '1bNMq...8hGH',
      type: 'Distribution',
      amount: -145000,
      usdValue: 26.8,
      timestamp: '22m ago',
      action: 'SELL',
    },
  ];

  const netflow = whaleFlows.reduce((sum, flow) => sum + flow.usdValue * (flow.action === 'BUY' ? 1 : -1), 0);

  return (
    <div className="relative">
      <button className="export-btn btn" title="Export Data">
        <Download size={14} />
      </button>

      {/* Summary KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="kpi-card">
          <div className="kpi-label">24h Net Flow</div>
          <div className="kpi-value positive">+$84.2M</div>
          <div className="kpi-change positive flex items-center gap-1">
            <TrendingUp size={12} /> Strong Inflow
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Whale Buys</div>
          <div className="kpi-value positive">142</div>
          <div className="kpi-change neutral">vs 89 sells</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Avg Buy Size</div>
          <div className="kpi-value">$1.2M</div>
          <div className="kpi-change positive">▲ +18%</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Smart Money Score</div>
          <div className="kpi-value text-[--mint]">8.7/10</div>
          <div className="kpi-change positive">Accumulation Phase</div>
        </div>
      </div>

      {/* Recent Whale Activity */}
      <div className="mb-4 text-xs uppercase tracking-wider text-[--text-muted]">
        Live Whale Activity (Last 30 min)
      </div>
      <table>
        <thead>
          <tr>
            <th>Wallet</th>
            <th>Type</th>
            <th className="text-right">Amount SOL</th>
            <th className="text-right">USD Value</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {whaleFlows.map((flow, idx) => (
            <tr key={idx} className="cursor-pointer hover:bg-[--mint-10]">
              <td className="font-mono text-xs">{flow.wallet}</td>
              <td>
                <span
                  className={`px-2 py-1 text-xs rounded-[--radius] ${
                    flow.type === 'Accumulation'
                      ? 'bg-[--mint-10] text-[--mint]'
                      : 'bg-[--red-20] text-[--red]'
                  }`}
                >
                  {flow.type}
                </span>
              </td>
              <td className={`text-right font-mono ${flow.amount > 0 ? 'positive' : 'negative'}`}>
                {flow.amount > 0 ? '+' : ''}
                {flow.amount.toLocaleString()}
              </td>
              <td className="text-right font-mono">${flow.usdValue.toFixed(1)}M</td>
              <td className="text-[--text-muted]">{flow.timestamp}</td>
              <td>
                {flow.action === 'BUY' ? (
                  <span className="flex items-center gap-1 positive">
                    <TrendingUp size={14} /> BUY
                  </span>
                ) : (
                  <span className="flex items-center gap-1 negative">
                    <TrendingDown size={14} /> SELL
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Alert Banner */}
      <div className="mt-6 p-4 border border-[--mint] bg-[--mint-10] rounded-[--radius-sm] pulse-border">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-[--mint] mb-1 flex items-center gap-2">
              <div className="live-dot" />
              WHALE ALERT
            </div>
            <div className="text-sm font-bold text-[--text]">
              3 wallets accumulated $52M SOL in last hour
            </div>
            <div className="text-xs text-[--text-muted] mt-1">Historical correlation: 78% price increase within 48h</div>
          </div>
          <button className="btn btn-primary">Track Wallets</button>
        </div>
      </div>
    </div>
  );
}
