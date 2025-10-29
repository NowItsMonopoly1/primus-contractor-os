'use client';

import { useEffect, useState } from 'react';
import { fetchIndexPerformance, type IndexPerformance } from '@/src/lib/indicatorsApi';
import IndexChart from './IndexChart';

type Props = {
  initialData?: IndexPerformance[];
};

export default function IndexPerformanceCard({ initialData = [] }: Props) {
  const [indices, setIndices] = useState<IndexPerformance[]>(initialData);
  const [loading, setLoading] = useState(initialData.length === 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchIndexPerformance();
        setIndices(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load index performance');
      } finally {
        setLoading(false);
      }
    };

    loadData();
    const interval = setInterval(loadData, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const formatPrice = (value: number) => {
    if (value >= 1000) return `$${value.toLocaleString()}`;
    return `$${value.toFixed(2)}`;
  };

  const bestPerformer = indices.length > 0
    ? indices.reduce((best, curr) => curr.change24h > best.change24h ? curr : best)
    : null;

  const worstPerformer = indices.length > 0
    ? indices.reduce((worst, curr) => curr.change24h < worst.change24h ? curr : worst)
    : null;

  const avgChange = indices.length > 0
    ? indices.reduce((sum, i) => sum + i.change24h, 0) / indices.length
    : 0;

  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-xl font-semibold" style={{ color: 'var(--terminal-green)' }}>
          Index Performance
        </h2>
        <p className="text-sm opacity-70">SOL vs Other L1s & Indices</p>
      </div>

      {loading && (
        <div className="text-center py-8 opacity-70">Loading index performance...</div>
      )}

      {error && (
        <div className="text-center py-8" style={{ color: 'var(--data-negative)' }}>
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="kpi">
              <div className="kpi-label">Best Performer</div>
              <div className="kpi-value data-positive">
                {bestPerformer?.indexName}
              </div>
              <div className="text-xs opacity-70">
                +{bestPerformer?.change24h.toFixed(2)}%
              </div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Avg Change</div>
              <div className={`kpi-value ${avgChange > 0 ? 'data-positive' : avgChange < 0 ? 'data-negative' : ''}`}>
                {avgChange > 0 ? '+' : ''}{avgChange.toFixed(2)}%
              </div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Worst Performer</div>
              <div className="kpi-value data-negative">
                {worstPerformer?.indexName}
              </div>
              <div className="text-xs opacity-70">
                {worstPerformer?.change24h.toFixed(2)}%
              </div>
            </div>
          </div>

          <IndexChart data={indices} />

          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-3 opacity-70">Index Details</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-2">Index</th>
                    <th className="text-right py-2">Price</th>
                    <th className="text-right py-2">24h Change</th>
                    <th className="text-center py-2">Constituents</th>
                  </tr>
                </thead>
                <tbody>
                  {indices
                    .sort((a, b) => b.change24h - a.change24h)
                    .map((idx, i) => (
                      <tr key={i} className="border-b border-gray-900">
                        <td className="py-2 font-semibold">{idx.indexName}</td>
                        <td className="text-right py-2">{formatPrice(idx.value)}</td>
                        <td className={`text-right py-2 font-semibold ${idx.change24h > 0 ? 'data-positive' : idx.change24h < 0 ? 'data-negative' : ''}`}>
                          {idx.change24h > 0 ? '+' : ''}{idx.change24h.toFixed(2)}%
                        </td>
                        <td className="text-center py-2 opacity-70">
                          {idx.constituentCount > 1 ? `${idx.constituentCount} assets` : '1 asset'}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 p-4 rounded" style={{ backgroundColor: 'var(--panel)' }}>
            <h4 className="text-sm font-semibold mb-2 opacity-70">Key Insights</h4>
            <ul className="text-sm space-y-1 opacity-80">
              <li>
                • SOL {indices.find(i => i.indexName === 'SOL')?.change24h ?? 0 > 0 ? 'outperforming' : 'underperforming'} BTC by{' '}
                {Math.abs(
                  (indices.find(i => i.indexName === 'SOL')?.change24h ?? 0) -
                  (indices.find(i => i.indexName === 'BTC')?.change24h ?? 0)
                ).toFixed(2)}%
              </li>
              <li>
                • {indices.find(i => i.indexName === 'SOLANA_DEFI')?.change24h ?? 0 > 0 ? 'Strong' : 'Weak'} momentum in Solana DeFi sector
              </li>
              <li>
                • Overall market sentiment:{' '}
                {avgChange > 2 ? 'Bullish' : avgChange < -2 ? 'Bearish' : 'Neutral'}
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
