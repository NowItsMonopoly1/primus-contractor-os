'use client';

import { useEffect, useState } from 'react';
import { fetchFundingRates, type FundingRate } from '@/src/lib/indicatorsApi';
import FundingRatesChart from './FundingRatesChart';

export default function FundingRatesCard() {
  const [fundingRates, setFundingRates] = useState<FundingRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedExchange, setSelectedExchange] = useState<string>('all');
  const [renderCount, setRenderCount] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('[FundingRates] Fetching data for exchange:', selectedExchange);
        const data = await fetchFundingRates(selectedExchange === 'all' ? undefined : selectedExchange);
        console.log('[FundingRates] Received data:', data?.length, 'items');
        setFundingRates(data);
        setRenderCount(prev => prev + 1); // Force re-render
      } catch (err) {
        console.error('[FundingRates] Error:', err);
        setError(err instanceof Error ? err.message : 'Failed to load funding rates');
      } finally {
        setLoading(false);
        console.log('[FundingRates] Setting loading to false');
      }
    };

    loadData();
    const interval = setInterval(loadData, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, [selectedExchange]);

  const exchanges = ['all', 'drift', 'mango', 'zeta'];

  // Calculate average funding rate
  const avgRate = fundingRates.length > 0
    ? fundingRates.reduce((sum, fr) => sum + fr.rate, 0) / fundingRates.length
    : 0;

  const sentiment = avgRate > 0.002 ? 'Bullish' : avgRate < -0.001 ? 'Bearish' : 'Neutral';
  const sentimentClass = avgRate > 0.002 ? 'data-positive' : avgRate < -0.001 ? 'data-negative' : 'data-neutral';

  console.log('[FundingRates] Render #' + renderCount + ' - loading:', loading, 'rates:', fundingRates.length, 'error:', error);

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: 'var(--terminal-green)' }}>
            Funding Rates
          </h2>
          <p className="text-sm opacity-70">Solana Perpetual DEXs</p>
        </div>

        <select
          value={selectedExchange}
          onChange={(e) => setSelectedExchange(e.target.value)}
          className="px-3 py-1 rounded border border-gray-700 bg-gray-900 text-sm"
          style={{ borderColor: 'var(--panel)' }}
        >
          {exchanges.map((ex) => (
            <option key={ex} value={ex}>
              {ex.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <div className="text-xs opacity-50 mb-2" style={{ fontFamily: 'monospace' }}>
        DEBUG: loading={String(loading)} error={String(!!error)} rates={fundingRates.length} render#{renderCount}
      </div>

      {loading && (
        <div className="text-center py-8 opacity-70">Loading funding rates...</div>
      )}

      {error && (
        <div className="text-center py-8" style={{ color: 'var(--data-negative)' }}>
          {error}
        </div>
      )}

      {!loading && !error && fundingRates.length === 0 && (
        <div className="text-center py-8" style={{ color: '#FFD700' }}>
          ⚠️ No data: API returned successfully but funding rates array is empty
        </div>
      )}

      {!loading && !error && fundingRates.length > 0 && (
        <>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="kpi">
              <div className="kpi-label">Avg Rate</div>
              <div className={`kpi-value ${sentimentClass}`}>
                {(avgRate * 100).toFixed(4)}%
              </div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Sentiment</div>
              <div className={`kpi-value ${sentimentClass}`}>
                {sentiment}
              </div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Markets</div>
              <div className="kpi-value">
                {fundingRates.length}
              </div>
            </div>
          </div>

          <FundingRatesChart data={fundingRates} />

          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-3 opacity-70">Current Rates</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-2">Exchange</th>
                    <th className="text-left py-2">Symbol</th>
                    <th className="text-right py-2">Current Rate</th>
                    <th className="text-right py-2">Predicted</th>
                  </tr>
                </thead>
                <tbody>
                  {fundingRates.map((fr, idx) => (
                    <tr key={idx} className="border-b border-gray-900">
                      <td className="py-2">
                        <span className="uppercase font-semibold">{fr.exchange}</span>
                      </td>
                      <td className="py-2">{fr.symbol}</td>
                      <td className={`text-right py-2 ${fr.rate > 0 ? 'data-positive' : fr.rate < 0 ? 'data-negative' : ''}`}>
                        {(fr.rate * 100).toFixed(4)}%
                      </td>
                      <td className="text-right py-2 opacity-70">
                        {fr.predictedRate ? `${(fr.predictedRate * 100).toFixed(4)}%` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
