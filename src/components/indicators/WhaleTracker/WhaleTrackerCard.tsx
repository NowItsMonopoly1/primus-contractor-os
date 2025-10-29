'use client';

import { useEffect, useState } from 'react';
import { fetchWhaleActivity, type WhaleActivity } from '@/src/lib/indicatorsApi';
import WhaleActivityChart from './WhaleActivityChart';

type Props = {
  initialData?: WhaleActivity[];
};

export default function WhaleTrackerCard({ initialData = [] }: Props) {
  const [activities, setActivities] = useState<WhaleActivity[]>(initialData);
  const [loading, setLoading] = useState(initialData.length === 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('[WhaleTracker] Starting data fetch, current loading:', loading);
        setLoading(true);
        setError(null);
        const data = await fetchWhaleActivity(undefined, 20);
        console.log('[WhaleTracker] Received data:', data?.length, 'activities');
        setActivities(data);
        console.log('[WhaleTracker] State updated, setting loading to false');
      } catch (err) {
        console.error('[WhaleTracker] Error:', err);
        setError(err instanceof Error ? err.message : 'Failed to load whale activity');
      } finally {
        setLoading(false);
        console.log('[WhaleTracker] Loading state set to false');
      }
    };

    loadData();
    const interval = setInterval(loadData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  // Calculate aggregate metrics
  const totalVolume = activities.reduce((sum, a) => sum + a.amountUsd, 0);
  const buyVolume = activities.filter((a) => a.action === 'buy').reduce((sum, a) => sum + a.amountUsd, 0);
  const sellVolume = activities.filter((a) => a.action === 'sell').reduce((sum, a) => sum + a.amountUsd, 0);
  const longShortRatio = sellVolume > 0 ? buyVolume / sellVolume : buyVolume > 0 ? 999 : 1;

  const formatUsd = (amount: number) => {
    if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(2)}M`;
    if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
    return `$${amount.toFixed(0)}`;
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  };

  const getActionColor = (action: WhaleActivity['action']) => {
    switch (action) {
      case 'buy': return 'data-positive';
      case 'sell': return 'data-negative';
      default: return 'text-yellow-400';
    }
  };

  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-xl font-semibold" style={{ color: 'var(--terminal-green)' }}>
          Whale Tracker
        </h2>
        <p className="text-sm opacity-70">Large Wallet Activity</p>
      </div>

      {loading && (
        <div className="text-center py-8 opacity-70">Loading whale activity...</div>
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
              <div className="kpi-label">Total Volume</div>
              <div className="kpi-value">{formatUsd(totalVolume)}</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Long/Short</div>
              <div className={`kpi-value ${longShortRatio > 1 ? 'data-positive' : longShortRatio < 1 ? 'data-negative' : ''}`}>
                {longShortRatio.toFixed(2)}
              </div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Activities</div>
              <div className="kpi-value">{activities.length}</div>
            </div>
          </div>

          <WhaleActivityChart data={activities} />

          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-3 opacity-70">Recent Activity</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {activities.slice(0, 10).map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded"
                  style={{ backgroundColor: 'var(--panel)' }}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`font-semibold uppercase text-xs ${getActionColor(activity.action)}`}>
                        {activity.action}
                      </span>
                      <span className="text-sm">{activity.token}</span>
                      <span className="text-xs opacity-50">on {activity.venue}</span>
                    </div>
                    <div className="text-xs opacity-70 font-mono">
                      {activity.wallet.slice(0, 8)}...{activity.wallet.slice(-6)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{formatUsd(activity.amountUsd)}</div>
                    <div className="text-xs opacity-50">{formatTimestamp(activity.timestamp)}</div>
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
