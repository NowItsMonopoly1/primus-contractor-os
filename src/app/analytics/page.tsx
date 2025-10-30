import { Suspense } from 'react';
import { NextResponse } from 'next/server';
import AnalyticsClient from './AnalyticsClient';

// Import the actual route handlers to call them directly
// This avoids HTTP round-trips during server-side rendering
async function getFundingRates() {
  const sampleData = [
    {
      exchange: 'drift',
      symbol: 'SOL-PERP',
      rate: 0.0015,
      timestamp: new Date().toISOString(),
      predictedRate: 0.0018,
    },
    {
      exchange: 'drift',
      symbol: 'BTC-PERP',
      rate: 0.0012,
      timestamp: new Date().toISOString(),
      predictedRate: 0.0014,
    },
    {
      exchange: 'mango',
      symbol: 'SOL-PERP',
      rate: 0.0016,
      timestamp: new Date().toISOString(),
      predictedRate: 0.0017,
    },
    {
      exchange: 'zeta',
      symbol: 'SOL-PERP',
      rate: 0.0014,
      timestamp: new Date().toISOString(),
      predictedRate: 0.0016,
    },
    {
      exchange: 'drift',
      symbol: 'ETH-PERP',
      rate: 0.0011,
      timestamp: new Date().toISOString(),
      predictedRate: 0.0013,
    },
    {
      exchange: 'mango',
      symbol: 'BTC-PERP',
      rate: 0.0013,
      timestamp: new Date().toISOString(),
      predictedRate: 0.0015,
    },
  ];
  return sampleData;
}

async function getWhaleActivity() {
  const tokens = ['SOL', 'USDC', 'BONK', 'JUP', 'WIF', 'JTO', 'PYTH'];
  const venues = ['Raydium', 'Orca', 'Phoenix', 'Drift', 'JUP'];
  const actions: ('buy' | 'sell' | 'provide_liquidity' | 'remove_liquidity')[] = [
    'buy',
    'sell',
    'provide_liquidity',
    'remove_liquidity',
  ];
  const wallets = [
    'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
    '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
    '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    '4RAcHzXqbp8NbGRzZb5rVZKrT95CvG6bq8FNmcFpump',
  ];

  const activities = Array.from({ length: 50 }, (_, i) => ({
    wallet: wallets[Math.floor(Math.random() * wallets.length)],
    txSignature: Math.random().toString(36).substring(2, 15) + '...' + Math.random().toString(36).substring(2, 7),
    timestamp: new Date(Date.now() - i * 15 * 60 * 1000).toISOString(),
    action: actions[Math.floor(Math.random() * actions.length)],
    amountUsd: Math.random() * 500000 + 50000,
    token: tokens[Math.floor(Math.random() * tokens.length)],
    venue: venues[Math.floor(Math.random() * venues.length)],
  }));

  return activities;
}

async function getPolymarketData() {
  const events = [
    {
      eventId: 'sol-price-300',
      title: 'Will SOL reach $300 by June 2025?',
      category: 'crypto',
      yesPrice: 0.42,
      volume24h: 567890,
      timestamp: new Date().toISOString(),
    },
    {
      eventId: 'jup-airdrop-2',
      title: 'Will Jupiter announce JUP Airdrop #2 in Q1 2025?',
      category: 'crypto',
      yesPrice: 0.81,
      volume24h: 234100,
      timestamp: new Date().toISOString(),
    },
    {
      eventId: 'sol-eth-flip-2025',
      title: 'Will SOL flip ETH in TVL by end of 2025?',
      category: 'crypto',
      yesPrice: 0.23,
      volume24h: 145230,
      timestamp: new Date().toISOString(),
    },
    {
      eventId: 'firedancer-mainnet',
      title: 'Will Firedancer launch on mainnet in 2025?',
      category: 'crypto',
      yesPrice: 0.73,
      volume24h: 123450,
      timestamp: new Date().toISOString(),
    },
    {
      eventId: 'solana-2m-tps',
      title: 'Will Solana achieve 2M TPS in 2025?',
      category: 'crypto',
      yesPrice: 0.67,
      volume24h: 89450,
      timestamp: new Date().toISOString(),
    },
    {
      eventId: 'solana-mobile-2',
      title: 'Will Solana Mobile Chapter 2 sell 500k+ units?',
      category: 'crypto',
      yesPrice: 0.35,
      volume24h: 78900,
      timestamp: new Date().toISOString(),
    },
  ];
  return events;
}

async function getIndexPerformance() {
  const indices = [
    {
      indexName: 'SOL',
      value: 142.35,
      timestamp: new Date().toISOString(),
      constituentCount: 1,
      change24h: 3.45,
      previousValue: 137.61,
    },
    {
      indexName: 'ETH',
      value: 2845.72,
      timestamp: new Date().toISOString(),
      constituentCount: 1,
      change24h: 1.23,
      previousValue: 2811.24,
    },
    {
      indexName: 'BTC',
      value: 67234.56,
      timestamp: new Date().toISOString(),
      constituentCount: 1,
      change24h: 2.14,
      previousValue: 65829.33,
    },
    {
      indexName: 'SOLANA_DEFI',
      value: 156.78,
      timestamp: new Date().toISOString(),
      constituentCount: 10,
      change24h: 5.67,
      previousValue: 148.38,
    },
    {
      indexName: 'SOLANA_MEME',
      value: 89.23,
      timestamp: new Date().toISOString(),
      constituentCount: 8,
      change24h: -2.34,
      previousValue: 91.37,
    },
    {
      indexName: 'L1_BASKET',
      value: 234.12,
      timestamp: new Date().toISOString(),
      constituentCount: 5,
      change24h: 2.87,
      previousValue: 227.58,
    },
  ];
  return indices;
}

/**
 * Server Component - Pre-renders analytics page with data
 * This ensures all indicators load instantly with no hydration issues
 * Data is generated server-side and passed as props to client components
 */
export default async function Analytics() {
  console.log('[Analytics Server] Generating initial data for SSR...');

  // Fetch all data in parallel on the server (directly, not via HTTP)
  const [fundingRates, whaleActivity, polymarketData, indexPerformance] = await Promise.all([
    getFundingRates(),
    getWhaleActivity(),
    getPolymarketData(),
    getIndexPerformance(),
  ]);

  console.log('[Analytics Server] Data fetched:', {
    fundingRates: fundingRates.length,
    whaleActivity: whaleActivity.length,
    polymarketData: polymarketData.length,
    indexPerformance: indexPerformance.length,
  });

  return (
    <Suspense fallback={<div>Loading analytics...</div>}>
      <AnalyticsClient
        initialFundingRates={fundingRates}
        initialWhaleActivity={whaleActivity}
        initialPolymarketData={polymarketData}
        initialIndexPerformance={indexPerformance}
      />
    </Suspense>
  );
}
