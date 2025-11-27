'use client';

import { Download, Zap, TrendingUp, Target, BarChart3 } from 'lucide-react';

const CURRENT_SIGNAL = {
  direction: 'LONG',
  asset: 'SOL',
  confidence: 84,
  expectedReturn: 23,
  timeframe: '7d',
  entryPrice: 185.2,
  targetPrice: 227.8,
  stopLoss: 178.4,
  reasoning: [
    'Whale accumulation pattern detected (a16z, Jump, Galaxy all buying)',
    'Funding rates at 78th percentile - strong long bias',
    'Liquidation cascade at $182.50 provides strong support',
    'On-chain activity +34% in 48h, network health optimal',
    'Historical correlation: 89% win rate on similar signals',
  ],
  backtestStats: {
    totalSignals: 127,
    winners: 106,
    losers: 21,
    winRate: 83.5,
    avgReturn: 21.4,
    sharpeRatio: 2.87,
    maxDrawdown: -12.3,
  },
};

export default function AIAlphaSignal() {
  const exportCSV = () => {
    const csv = [
      ['Metric', 'Value'].join(','),
      ['Direction', CURRENT_SIGNAL.direction].join(','),
      ['Asset', CURRENT_SIGNAL.asset].join(','),
      ['Confidence', `${CURRENT_SIGNAL.confidence}%`].join(','),
      ['Expected Return', `${CURRENT_SIGNAL.expectedReturn}%`].join(','),
      ['Timeframe', CURRENT_SIGNAL.timeframe].join(','),
      ['Entry Price', `$${CURRENT_SIGNAL.entryPrice}`].join(','),
      ['Target', `$${CURRENT_SIGNAL.targetPrice}`].join(','),
      ['Stop Loss', `$${CURRENT_SIGNAL.stopLoss}`].join(','),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-alpha-signal-${Date.now()}.csv`;
    a.click();
  };

  const isBullish = CURRENT_SIGNAL.direction === 'LONG';

  return (
    <div className="relative">
      <button onClick={exportCSV} className="export-btn btn" title="Export CSV">
        <Download size={14} />
        <span className="ml-2">CSV</span>
      </button>

      {/* Main AI Signal Box */}
      <div
        className={`ai-signal mb-6 ${isBullish ? 'bullish' : 'bearish'} pulse-red`}
        style={{ border: `3px solid ${isBullish ? 'var(--cyan)' : 'var(--negative)'}` }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Zap size={40} className={isBullish ? 'text-[--cyan]' : 'text-[--negative]'} />
          <div className="ai-signal-title" style={{ color: isBullish ? 'var(--cyan)' : 'var(--negative)' }}>
            {CURRENT_SIGNAL.direction} {CURRENT_SIGNAL.asset}
          </div>
          <Zap size={40} className={isBullish ? 'text-[--cyan]' : 'text-[--negative]'} />
        </div>

        <div className="ai-signal-confidence font-bold" style={{ color: isBullish ? 'var(--cyan)' : 'var(--negative)' }}>
          {CURRENT_SIGNAL.confidence}% Confidence
        </div>

        <div className="ai-signal-expected text-lg mb-4">
          Expected: <span className="font-bold" style={{ color: isBullish ? 'var(--cyan)' : 'var(--negative)' }}>
            +{CURRENT_SIGNAL.expectedReturn}%
          </span> in {CURRENT_SIGNAL.timeframe}
        </div>

        <div className="grid grid-cols-3 gap-4 text-left">
          <div className="p-3 bg-[--bg] rounded-[--radius-sm]">
            <div className="text-xs text-[--text-muted] mb-1">Entry Price</div>
            <div className="text-xl font-bold font-mono">${CURRENT_SIGNAL.entryPrice}</div>
          </div>
          <div className="p-3 bg-[--bg] rounded-[--radius-sm]">
            <div className="text-xs text-[--text-muted] mb-1">Target</div>
            <div className="text-xl font-bold font-mono positive">${CURRENT_SIGNAL.targetPrice}</div>
          </div>
          <div className="p-3 bg-[--bg] rounded-[--radius-sm]">
            <div className="text-xs text-[--text-muted] mb-1">Stop Loss</div>
            <div className="text-xl font-bold font-mono negative">${CURRENT_SIGNAL.stopLoss}</div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4">
          <button className="btn btn-primary text-lg px-8 h-14 flex items-center gap-2">
            <Target size={20} />
            Copy Trade Signal
          </button>
          <button className="btn text-lg px-8 h-14">Set Alerts</button>
        </div>
      </div>

      {/* AI Reasoning */}
      <div className="mb-6 p-6 bg-[--panel] border border-[--border] rounded-[--radius-sm]">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={20} className="text-[--red]" />
          <div className="text-sm font-bold uppercase tracking-wider text-[--red]">
            AI Reasoning & Data Points
          </div>
        </div>
        <ul className="space-y-2">
          {CURRENT_SIGNAL.reasoning.map((reason, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm">
              <span className="text-[--cyan] mt-1">✓</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Backtest Performance */}
      <div className="mb-6">
        <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-4">
          Backtested Performance (Last 6 Months)
        </div>
        <div className="grid grid-cols-4 gap-4">
          <div className="kpi-card">
            <div className="kpi-label">Win Rate</div>
            <div className="kpi-value positive">{CURRENT_SIGNAL.backtestStats.winRate}%</div>
            <div className="kpi-change neutral">
              {CURRENT_SIGNAL.backtestStats.winners}W / {CURRENT_SIGNAL.backtestStats.losers}L
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Avg Return</div>
            <div className="kpi-value positive">+{CURRENT_SIGNAL.backtestStats.avgReturn}%</div>
            <div className="kpi-change positive">Per signal</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Sharpe Ratio</div>
            <div className="kpi-value text-[--cyan]">{CURRENT_SIGNAL.backtestStats.sharpeRatio}</div>
            <div className="kpi-change positive">Excellent</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Max Drawdown</div>
            <div className="kpi-value negative">{CURRENT_SIGNAL.backtestStats.maxDrawdown}%</div>
            <div className="kpi-change neutral">Low risk</div>
          </div>
        </div>
      </div>

      {/* Recent Signals History */}
      <div>
        <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-4">
          Recent Signal History (Last 30 Days)
        </div>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Signal</th>
              <th className="text-right">Entry</th>
              <th className="text-right">Exit</th>
              <th className="text-right">Return</th>
              <th className="text-right">Duration</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              { date: '2025-01-20', signal: 'LONG SOL', entry: 178.4, exit: 192.1, return: 7.68, duration: '4d', status: 'WIN' },
              { date: '2025-01-14', signal: 'LONG SOL', entry: 165.2, exit: 181.7, return: 9.99, duration: '6d', status: 'WIN' },
              { date: '2025-01-08', signal: 'SHORT SOL', entry: 172.8, exit: 165.9, return: 3.99, duration: '3d', status: 'WIN' },
              { date: '2025-01-02', signal: 'LONG SOL', entry: 158.1, exit: 169.4, return: 7.15, duration: '5d', status: 'WIN' },
              { date: '2024-12-28', signal: 'LONG SOL', entry: 152.6, exit: 148.9, return: -2.42, duration: '2d', status: 'LOSS' },
            ].map((trade, idx) => (
              <tr key={idx} className="cursor-pointer hover:bg-[--red-10]">
                <td className="font-mono text-xs text-[--text-muted]">{trade.date}</td>
                <td className="font-bold">{trade.signal}</td>
                <td className="text-right font-mono">${trade.entry}</td>
                <td className="text-right font-mono">${trade.exit}</td>
                <td className={`text-right font-mono font-bold ${trade.return > 0 ? 'positive' : 'negative'}`}>
                  {trade.return > 0 ? '+' : ''}{trade.return.toFixed(2)}%
                </td>
                <td className="text-right font-mono text-xs text-[--text-muted]">{trade.duration}</td>
                <td>
                  <span
                    className={`px-2 py-1 text-xs rounded-[--radius] font-bold ${
                      trade.status === 'WIN'
                        ? 'bg-[--cyan-20] text-[--cyan]'
                        : 'bg-[--red-20] text-[--negative]'
                    }`}
                  >
                    {trade.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 p-4 bg-[--bg] border border-[--border] rounded-[--radius-sm] text-xs text-[--text-muted]">
        <strong>Disclaimer:</strong> AI signals are probabilistic predictions based on historical data, on-chain metrics, and market sentiment. Past performance does not guarantee future results. Trade at your own risk. Not financial advice.
      </div>
    </div>
  );
}
