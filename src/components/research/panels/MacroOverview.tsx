'use client';

import { Download } from 'lucide-react';

export default function MacroOverview() {
  const metrics = [
    { label: 'SOL Price', value: '$185.20', change: '+2.1%', positive: true },
    { label: 'Market Cap', value: '$87.2B', change: '+3.4%', positive: true },
    { label: '24h Volume', value: '$3.2B', change: '-1.2%', positive: false },
    { label: 'Total Value Locked', value: '$4.8B', change: '+5.7%', positive: true },
    { label: 'Active Addresses', value: '1.2M', change: '+8.3%', positive: true },
    { label: 'Network Fees', value: '$420K', change: '+12.1%', positive: true },
  ];

  return (
    <div className="relative">
      <button className="export-btn btn" title="Export Data">
        <Download size={14} />
      </button>

      <div className="kpi-grid">
        {metrics.map((metric, idx) => (
          <div key={idx} className="kpi-card" title="Click for 30d history">
            <div className="kpi-label">{metric.label}</div>
            <div className="kpi-value">{metric.value}</div>
            <div className={`kpi-change ${metric.positive ? 'positive' : 'negative'}`}>
              {metric.positive ? '▲' : '▼'} {metric.change}
            </div>
          </div>
        ))}
      </div>

      {/* Market Sentiment Gauge */}
      <div className="mt-6 p-4 border border-[--border] rounded-[--radius-sm]">
        <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-3">
          Market Sentiment
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-2 bg-[--bg] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[--red] via-[--data-neutral] to-[--mint]"
              style={{ width: '68%' }}
            />
          </div>
          <span className="text-sm font-bold text-[--mint]">68 / 100</span>
          <span className="text-xs uppercase text-[--text-muted]">Bullish</span>
        </div>
      </div>
    </div>
  );
}
