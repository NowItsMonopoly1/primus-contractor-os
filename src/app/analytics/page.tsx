'use client';

import FundingRatesCard from '@/src/components/indicators/FundingRates/FundingRatesCard';
import WhaleTrackerCard from '@/src/components/indicators/WhaleTracker/WhaleTrackerCard';
import PolymarketCard from '@/src/components/indicators/Polymarket/PolymarketCard';
import IndexPerformanceCard from '@/src/components/indicators/IndexPerformance/IndexPerformanceCard';

export default function Analytics() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--terminal-green)' }}>
          Trading Indicators
        </h1>
        <p className="opacity-70">
          Real-time analytics for Solana blockchain trading activity
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FundingRatesCard />
        <WhaleTrackerCard />
        <PolymarketCard />
        <IndexPerformanceCard />
      </div>

      <section className="card mt-6">
        <h2 style={{ marginTop: 0 }}>Advanced Analytics (Coming Soon)</h2>
        <p className="opacity-70">
          Sector rotations, correlation heatmaps, and cross-chain exposures for institutional users.
        </p>
      </section>
    </main>
  );
}
