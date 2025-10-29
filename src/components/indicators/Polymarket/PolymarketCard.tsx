'use client';

import { useEffect, useState } from 'react';
import { fetchPolymarketData, type PolymarketEvent } from '@/src/lib/indicatorsApi';
import PredictionChart from './PredictionChart';

type Props = {
  initialData?: PolymarketEvent[];
};

export default function PolymarketCard({ initialData = [] }: Props) {
  const [events, setEvents] = useState<PolymarketEvent[]>(initialData);
  const [loading, setLoading] = useState(initialData.length === 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPolymarketData('crypto');
        setEvents(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load Polymarket data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
    const interval = setInterval(loadData, 120000); // Refresh every 2 minutes
    return () => clearInterval(interval);
  }, []);

  const formatUsd = (amount: number) => {
    if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(2)}M`;
    if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
    return `$${amount.toFixed(0)}`;
  };

  const totalVolume = events.reduce((sum, e) => sum + e.volume24h, 0);
  const avgYesPrice = events.length > 0
    ? events.reduce((sum, e) => sum + e.yesPrice, 0) / events.length
    : 0;
  const marketSentiment = avgYesPrice > 0.6 ? 'Bullish' : avgYesPrice < 0.4 ? 'Bearish' : 'Neutral';
  const sentimentClass = avgYesPrice > 0.6 ? 'data-positive' : avgYesPrice < 0.4 ? 'data-negative' : 'data-neutral';

  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-xl font-semibold" style={{ color: 'var(--terminal-green)' }}>
          Prediction Markets
        </h2>
        <p className="text-sm opacity-70">Solana Ecosystem Sentiment</p>
      </div>

      {loading && (
        <div className="text-center py-8 opacity-70">Loading prediction markets...</div>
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
              <div className="kpi-label">24h Volume</div>
              <div className="kpi-value">{formatUsd(totalVolume)}</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Avg Probability</div>
              <div className={`kpi-value ${sentimentClass}`}>
                {(avgYesPrice * 100).toFixed(0)}%
              </div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Sentiment</div>
              <div className={`kpi-value ${sentimentClass}`}>
                {marketSentiment}
              </div>
            </div>
          </div>

          <PredictionChart data={events} />

          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-3 opacity-70">Active Markets</h3>
            <div className="space-y-3">
              {events.map((event, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded"
                  style={{ backgroundColor: 'var(--panel)' }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-medium flex-1">{event.title}</h4>
                    <span className="text-xs opacity-50 ml-2">{formatUsd(event.volume24h)}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="opacity-70">YES</span>
                        <span className={event.yesPrice > 0.5 ? 'data-positive' : ''}>
                          {(event.yesPrice * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full"
                          style={{
                            width: `${event.yesPrice * 100}%`,
                            backgroundColor: event.yesPrice > 0.5 ? '#00FF41' : '#FF4444',
                          }}
                        />
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs opacity-50">NO</div>
                      <div className={`text-sm ${event.yesPrice < 0.5 ? 'data-negative' : ''}`}>
                        {((1 - event.yesPrice) * 100).toFixed(0)}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
