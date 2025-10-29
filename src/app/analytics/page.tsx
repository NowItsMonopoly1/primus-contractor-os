import { Suspense } from 'react';
import AnalyticsClient from './AnalyticsClient';

// Helper to fetch from API routes server-side
async function fetchFromAPI(url: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const fullUrl = `${baseUrl}${url}`;
  console.log('[Analytics Server] Fetching from:', fullUrl);
  const res = await fetch(fullUrl, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return res.json();
}

// Server Component - fetches data on the server
export default async function Analytics() {
  console.log('[Analytics Server] Fetching initial data...');

  // Fetch all data in parallel on the server
  const [fundingRatesRes, whaleActivityRes, polymarketRes, indexPerformanceRes] = await Promise.all([
    fetchFromAPI('/api/indicators/funding-rates').catch((err) => {
      console.error('[Analytics Server] Error fetching funding rates:', err);
      return { fundingRates: [] };
    }),
    fetchFromAPI('/api/indicators/whale-tracker?limit=20').catch((err) => {
      console.error('[Analytics Server] Error fetching whale activity:', err);
      return { activities: [] };
    }),
    fetchFromAPI('/api/indicators/polymarket?category=crypto').catch((err) => {
      console.error('[Analytics Server] Error fetching polymarket:', err);
      return { events: [] };
    }),
    fetchFromAPI('/api/indicators/index-performance').catch((err) => {
      console.error('[Analytics Server] Error fetching index performance:', err);
      return { indices: [] };
    }),
  ]);

  const fundingRates = fundingRatesRes.fundingRates || [];
  const whaleActivity = whaleActivityRes.activities || [];
  const polymarketData = polymarketRes.events || [];
  const indexPerformance = indexPerformanceRes.indices || [];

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
