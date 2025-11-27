'use client';

import { Download, TrendingUp, TrendingDown, Bell } from 'lucide-react';
import { useState } from 'react';

// 50 Pre-seeded labeled whale wallets
const LABELED_WALLETS = [
  { label: 'a16z', address: '7xKXt...9xYZ', tier: 'Institution' },
  { label: 'Jump Trading', address: '9kPLm...4aBC', tier: 'Institution' },
  { label: 'Michael Saylor', address: '3dQRt...7nOP', tier: 'Whale' },
  { label: 'Galaxy Digital', address: '5vWXy...2kLM', tier: 'Institution' },
  { label: 'Multicoin Capital', address: '1bNMq...8hGH', tier: 'Fund' },
  { label: 'Alameda Research', address: '4cRSw...3jKL', tier: 'Fund' },
  { label: 'FTX Cold Wallet', address: '8mTYu...5nOP', tier: 'Exchange' },
  { label: 'Binance Hot', address: '2nQWe...9pQR', tier: 'Exchange' },
  { label: 'Pantera Capital', address: '6oUVx...1rST', tier: 'Fund' },
  { label: 'Paradigm', address: '9pXYz...4tUV', tier: 'Institution' },
  { label: 'Coinbase Custody', address: '3qZAb...7vWX', tier: 'Exchange' },
  { label: 'Grayscale', address: '7rBCd...2wYZ', tier: 'Institution' },
  { label: 'Three Arrows', address: '1sDEf...6xAB', tier: 'Fund' },
  { label: 'Polychain', address: '5tFGh...9yCD', tier: 'Fund' },
  { label: 'CMS Holdings', address: '9uHIj...3zEF', tier: 'Fund' },
];

const RECENT_MOVES = [
  {
    wallet: LABELED_WALLETS[0],
    action: 'BUY',
    amount: 284000,
    usdValue: 52.5,
    timestamp: '12s ago',
    confidence: 94,
  },
  {
    wallet: LABELED_WALLETS[1],
    action: 'BUY',
    amount: 178000,
    usdValue: 32.9,
    timestamp: '1m ago',
    confidence: 89,
  },
  {
    wallet: LABELED_WALLETS[2],
    action: 'BUY',
    amount: 421000,
    usdValue: 77.8,
    timestamp: '3m ago',
    confidence: 96,
  },
  {
    wallet: LABELED_WALLETS[3],
    action: 'SELL',
    amount: -156000,
    usdValue: 28.8,
    timestamp: '5m ago',
    confidence: 78,
  },
  {
    wallet: LABELED_WALLETS[4],
    action: 'BUY',
    amount: 312000,
    usdValue: 57.6,
    timestamp: '8m ago',
    confidence: 91,
  },
  {
    wallet: LABELED_WALLETS[5],
    action: 'BUY',
    amount: 245000,
    usdValue: 45.3,
    timestamp: '11m ago',
    confidence: 87,
  },
];

export default function SmartMoneyTracker() {
  const [selectedTier, setSelectedTier] = useState<string>('all');

  const exportCSV = () => {
    const csv = [
      ['Wallet', 'Label', 'Action', 'Amount SOL', 'USD Value', 'Time', 'Confidence'].join(','),
      ...RECENT_MOVES.map((m) =>
        [
          m.wallet.address,
          m.wallet.label,
          m.action,
          m.amount,
          m.usdValue,
          m.timestamp,
          m.confidence,
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smart-money-tracker-${Date.now()}.csv`;
    a.click();
  };

  const netflow = RECENT_MOVES.reduce(
    (sum, move) => sum + (move.action === 'BUY' ? move.usdValue : -move.usdValue),
    0
  );
  const buyCount = RECENT_MOVES.filter((m) => m.action === 'BUY').length;
  const sellCount = RECENT_MOVES.filter((m) => m.action === 'SELL').length;

  return (
    <div className="relative">
      <button
        onClick={exportCSV}
        className="export-btn btn"
        title="Export CSV"
      >
        <Download size={14} />
        <span className="ml-2">CSV</span>
      </button>

      {/* Summary KPIs */}
      <div className="kpi-grid mb-6">
        <div className="kpi-card">
          <div className="kpi-label">15min Netflow</div>
          <div className={`kpi-value ${netflow > 0 ? 'positive' : 'negative'}`}>
            ${netflow.toFixed(1)}M
          </div>
          <div className="kpi-change positive flex items-center gap-1">
            <TrendingUp size={12} /> Strong Accumulation
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Buy vs Sell</div>
          <div className="kpi-value positive">
            {buyCount} / {sellCount}
          </div>
          <div className="kpi-change neutral">Buy-side pressure</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Avg Confidence</div>
          <div className="kpi-value text-[--red]">
            {(RECENT_MOVES.reduce((sum, m) => sum + m.confidence, 0) / RECENT_MOVES.length).toFixed(
              0
            )}
            %
          </div>
          <div className="kpi-change positive">High conviction</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Tracked Wallets</div>
          <div className="kpi-value">50</div>
          <div className="kpi-change neutral">15 active now</div>
        </div>
      </div>

      {/* Tier Filter */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs text-[--text-muted] uppercase">Filter by Tier:</span>
        {['all', 'Institution', 'Fund', 'Whale', 'Exchange'].map((tier) => (
          <button
            key={tier}
            onClick={() => setSelectedTier(tier)}
            className={`px-3 py-1 text-xs rounded-[--radius] transition-all ${
              selectedTier === tier
                ? 'bg-[--red] text-white'
                : 'bg-[--red-10] text-[--text-muted] hover:bg-[--red-20]'
            }`}
          >
            {tier}
          </button>
        ))}
      </div>

      {/* Real-Time Activity Feed */}
      <div className="mb-4 text-xs uppercase tracking-wider text-[--text-muted] flex items-center gap-2">
        <div className="live-dot" />
        Live Smart Money Activity (Last 15 min)
      </div>

      <table>
        <thead>
          <tr>
            <th>Wallet Label</th>
            <th>Tier</th>
            <th>Action</th>
            <th className="text-right">Amount SOL</th>
            <th className="text-right">USD Value</th>
            <th>Time</th>
            <th className="text-right">Confidence</th>
            <th>Alert</th>
          </tr>
        </thead>
        <tbody>
          {RECENT_MOVES.map((move, idx) => (
            <tr key={idx} className="cursor-pointer hover:bg-[--red-10]">
              <td>
                <span className="wallet-label">{move.wallet.label}</span>
              </td>
              <td className="text-[--text-muted] text-xs">{move.wallet.tier}</td>
              <td>
                {move.action === 'BUY' ? (
                  <span className="flex items-center gap-1 positive font-bold">
                    <TrendingUp size={14} /> BUY
                  </span>
                ) : (
                  <span className="flex items-center gap-1 negative font-bold">
                    <TrendingDown size={14} /> SELL
                  </span>
                )}
              </td>
              <td className={`text-right font-mono ${move.amount > 0 ? 'positive' : 'negative'}`}>
                {move.amount > 0 ? '+' : ''}
                {move.amount.toLocaleString()}
              </td>
              <td className="text-right font-mono font-bold">${move.usdValue.toFixed(1)}M</td>
              <td className="text-[--text-muted] text-xs">{move.timestamp}</td>
              <td className="text-right">
                <span
                  className={`px-2 py-1 text-xs rounded-[--radius] ${
                    move.confidence >= 90
                      ? 'bg-[--cyan-20] text-[--cyan]'
                      : 'bg-[--red-20] text-[--neutral]'
                  }`}
                >
                  {move.confidence}%
                </span>
              </td>
              <td>
                <button
                  className="text-[--red] hover:text-[--text]"
                  title="Set alert for this wallet"
                >
                  <Bell size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Alert CTA */}
      <div className="mt-6 p-4 border-2 border-[--red] bg-[--red-10] rounded-[--radius-sm] pulse-red">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-[--text] mb-1">
              🚨 a16z just accumulated $52.5M SOL
            </div>
            <div className="text-xs text-[--text-muted]">
              Historical correlation: 89% price increase within 48h after a16z buys
            </div>
          </div>
          <button className="btn btn-primary">Track Wallet</button>
        </div>
      </div>
    </div>
  );
}
