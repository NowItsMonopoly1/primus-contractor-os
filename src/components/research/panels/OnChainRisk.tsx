'use client';

import { Download, AlertTriangle, Shield, Activity } from 'lucide-react';

export default function OnChainRisk() {
  const riskMetrics = [
    { metric: 'Validator Health', value: 98.7, status: 'optimal', change: '+0.3%' },
    { metric: 'Network Congestion', value: 23.4, status: 'low', change: '-12%' },
    { metric: 'MEV Bot Activity', value: 42.1, status: 'moderate', change: '+8%' },
    { metric: 'Liquidation Risk', value: 15.2, status: 'low', change: '-5%' },
    { metric: 'Smart Contract Risk', value: 8.9, status: 'minimal', change: '0%' },
    { metric: 'Bridge Exposure', value: 31.5, status: 'moderate', change: '+3%' },
  ];

  const alerts = [
    {
      severity: 'warning',
      title: 'Elevated MEV Activity',
      description: 'Sandwich attacks up 18% in last 4h',
      time: '12m ago',
    },
    {
      severity: 'info',
      title: 'Network Upgrade Scheduled',
      description: 'Validator upgrade in 48h - expect brief volatility',
      time: '1h ago',
    },
  ];

  return (
    <div className="relative">
      <button className="export-btn btn" title="Export Data">
        <Download size={14} />
      </button>

      {/* Risk Score Dashboard */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="kpi-card col-span-1">
          <div className="kpi-label">Overall Risk Score</div>
          <div className="kpi-value text-[--mint]">7.8/10</div>
          <div className="kpi-change positive flex items-center gap-1">
            <Shield size={12} /> Low Risk
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Network Health</div>
          <div className="kpi-value positive">98.7%</div>
          <div className="kpi-change positive">▲ Optimal</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Systemic Risk</div>
          <div className="kpi-value text-[--mint]">Low</div>
          <div className="kpi-change neutral">Stable</div>
        </div>
      </div>

      {/* Risk Metrics Table */}
      <div className="mb-4 text-xs uppercase tracking-wider text-[--text-muted]">
        On-Chain Risk Metrics
      </div>
      <table>
        <thead>
          <tr>
            <th>Risk Factor</th>
            <th className="text-right">Score</th>
            <th>Status</th>
            <th className="text-right">24h Change</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {riskMetrics.map((risk, idx) => {
            const statusColor =
              risk.status === 'optimal'
                ? 'text-[--mint] bg-[--mint-10]'
                : risk.status === 'low' || risk.status === 'minimal'
                ? 'text-[--mint] bg-[--mint-10]'
                : risk.status === 'moderate'
                ? 'text-[--data-neutral] bg-[--data-neutral]/10'
                : 'text-[--red] bg-[--red-20]';

            return (
              <tr key={idx} className="cursor-pointer hover:bg-[--mint-10]">
                <td className="font-bold">{risk.metric}</td>
                <td className="text-right font-mono text-[--text]">{risk.value}</td>
                <td>
                  <span className={`px-2 py-1 text-xs rounded-[--radius] uppercase ${statusColor}`}>
                    {risk.status}
                  </span>
                </td>
                <td
                  className={`text-right font-mono ${
                    risk.change.startsWith('+') ? 'neutral' : risk.change.startsWith('-') ? 'positive' : 'neutral'
                  }`}
                >
                  {risk.change}
                </td>
                <td>
                  <button className="text-xs text-[--mint] hover:underline">Monitor</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Risk Alerts */}
      <div className="mt-6 space-y-3">
        <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-3">
          <AlertTriangle size={14} className="inline mr-2" />
          Active Risk Alerts
        </div>
        {alerts.map((alert, idx) => (
          <div
            key={idx}
            className={`p-4 border rounded-[--radius-sm] ${
              alert.severity === 'warning'
                ? 'border-[--data-neutral] bg-[--data-neutral]/10'
                : 'border-[--border] bg-[--panel]'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {alert.severity === 'warning' ? (
                    <AlertTriangle size={14} className="text-[--data-neutral]" />
                  ) : (
                    <Activity size={14} className="text-[--mint]" />
                  )}
                  <span className="text-sm font-bold text-[--text]">{alert.title}</span>
                </div>
                <div className="text-xs text-[--text-muted]">{alert.description}</div>
                <div className="text-xs text-[--text-muted] mt-1">{alert.time}</div>
              </div>
              <button className="btn text-xs">Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Risk Heatmap Summary */}
      <div className="mt-6 p-4 border border-[--border] rounded-[--radius-sm]">
        <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-3">
          Risk Exposure Breakdown
        </div>
        <div className="grid grid-cols-4 gap-2">
          {['DeFi Protocols', 'Bridges', 'Validators', 'MEV'].map((category, idx) => (
            <div key={idx} className="text-center">
              <div className="h-16 bg-gradient-to-t from-[--mint] to-transparent opacity-30 rounded-[--radius]" style={{height: `${Math.random() * 60 + 20}px`}} />
              <div className="text-xs text-[--text-muted] mt-2">{category}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
