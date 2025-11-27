'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import FundingRatesCard from '@/src/components/indicators/FundingRates/FundingRatesCard';
import WhaleTrackerCard from '@/src/components/indicators/WhaleTracker/WhaleTrackerCard';
import PolymarketCard from '@/src/components/indicators/Polymarket/PolymarketCard';
import IndexPerformanceCard from '@/src/components/indicators/IndexPerformance/IndexPerformanceCard';
import LiveSolPrice from '@/src/components/LiveSolPrice';
import CollapsiblePanel from '@/src/components/CollapsiblePanel';
import type { FundingRate, WhaleActivity, PolymarketEvent, IndexPerformance } from '@/src/lib/indicatorsApi';

type Props = {
  initialFundingRates: FundingRate[];
  initialWhaleActivity: WhaleActivity[];
  initialPolymarketData: PolymarketEvent[];
  initialIndexPerformance: IndexPerformance[];
};

export default function AnalyticsClient({
  initialFundingRates,
  initialWhaleActivity,
  initialPolymarketData,
  initialIndexPerformance,
}: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    console.log('[AnalyticsClient] Component mounted with initial data:', {
      fundingRates: initialFundingRates.length,
      whaleActivity: initialWhaleActivity.length,
      polymarket: initialPolymarketData.length,
      indexPerformance: initialIndexPerformance.length,
    });
    setMounted(true);
  }, [initialFundingRates, initialWhaleActivity, initialPolymarketData, initialIndexPerformance]);

  console.log('[AnalyticsClient] Rendering - mounted:', mounted);

  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Hero Section with Live SOL Ticker */}
      <section
        className="hero"
        style={{
          background: 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)',
          padding: '60px 24px',
          marginBottom: '48px',
          borderRadius: 'var(--radius)',
        }}
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1
            style={{
              fontSize: '64px',
              fontWeight: 700,
              marginBottom: '16px',
              color: '#000',
              textShadow: '0 2px 10px rgba(0,0,0,0.2)',
            }}
          >
            Unlock Solana Alpha Faster Than a TPS Spike
          </h1>

          <LiveSolPrice />

          <p
            style={{
              fontSize: '18px',
              marginBottom: '32px',
              color: '#000',
              opacity: 0.8,
            }}
          >
            10k Degens & Institutions Building on Primus
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a
              href="#indicators"
              className="btn primary"
              style={{
                fontSize: '18px',
                padding: '16px 32px',
                background: '#000',
                color: '#14F195',
              }}
            >
              Start Free →
            </a>
            <a
              href="#demo"
              className="btn"
              style={{
                fontSize: '18px',
                padding: '16px 32px',
                background: 'rgba(0,0,0,0.3)',
                color: '#FFF',
                border: '2px solid rgba(0,0,0,0.5)',
              }}
            >
              Live Demo →
            </a>
          </div>
        </motion.div>
      </section>

      {/* Indicators Grid */}
      <div className="container" id="indicators">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div
            style={{
              display: 'grid',
              gap: '24px',
              marginBottom: '48px',
            }}
          >
            <CollapsiblePanel title="📊 Solana Perpetual DEX Funding Rates" defaultOpen={true}>
              <FundingRatesCard initialData={initialFundingRates} />
            </CollapsiblePanel>

            <CollapsiblePanel title="🐋 Whale Activity Tracker" defaultOpen={true}>
              <WhaleTrackerCard initialData={initialWhaleActivity} />
            </CollapsiblePanel>

            <CollapsiblePanel title="🎲 Polymarket Prediction Markets" defaultOpen={false}>
              <PolymarketCard initialData={initialPolymarketData} />
            </CollapsiblePanel>

            <CollapsiblePanel title="📈 Index Performance Dashboard" defaultOpen={false}>
              <IndexPerformanceCard initialData={initialIndexPerformance} />
            </CollapsiblePanel>
          </div>
        </motion.div>

        {/* Advanced Analytics Teaser */}
        <motion.section
          className="card"
          style={{
            background: 'var(--panel)',
            border: '2px solid var(--border-active)',
            position: 'relative',
            overflow: 'hidden',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'var(--gradient-solana)',
            }}
          />

          <h2
            style={{
              marginTop: 0,
              fontSize: '32px',
              background: 'var(--gradient-solana)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            🔒 Advanced Analytics (Coming Q1)
          </h2>

          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Sector rotations, correlation heatmaps, and cross-chain exposures for institutional users.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '16px',
              marginBottom: '24px',
            }}
          >
            {['Sector Heatmaps', 'Cross-Chain Correlations', 'Solana Exposures', 'Custom Indicators'].map(
              (feature) => (
                <div
                  key={feature}
                  style={{
                    padding: '16px',
                    background: 'rgba(153, 69, 255, 0.1)',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>✨ {feature}</div>
                </div>
              )
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              className="btn primary pulse"
              style={{
                fontSize: '16px',
                padding: '12px 24px',
              }}
            >
              Join Waitlist (500 Spots Left)
            </button>
            <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              🎁 First 100 users get 500 free SOL credits
            </span>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
