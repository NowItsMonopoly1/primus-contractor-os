/**
 * API client functions for trading indicators
 */

export type FundingRate = {
  exchange: string;
  symbol: string;
  rate: number;
  timestamp: string;
  predictedRate?: number;
};

export type WhaleActivity = {
  wallet: string;
  txSignature: string;
  timestamp: string;
  action: 'buy' | 'sell' | 'provide_liquidity' | 'remove_liquidity';
  amountUsd: number;
  token: string;
  venue: string;
};

export type PolymarketEvent = {
  eventId: string;
  title: string;
  category: string;
  yesPrice: number;
  volume24h: number;
  timestamp: string;
};

export type IndexPerformance = {
  indexName: string;
  value: number;
  timestamp: string;
  constituentCount: number;
  change24h: number;
};

/**
 * Fetch funding rates from Solana perpetual DEXs
 */
export async function fetchFundingRates(exchange?: string): Promise<FundingRate[]> {
  const params = new URLSearchParams();
  if (exchange) params.set('exchange', exchange);

  const url = `/api/indicators/funding-rates?${params.toString()}`;
  console.log('[indicatorsApi] Fetching funding rates from:', url);

  const res = await fetch(url, {
    cache: 'no-store'
  });

  console.log('[indicatorsApi] Response status:', res.status, res.statusText);
  if (!res.ok) {
    const errorText = await res.text();
    console.error('[indicatorsApi] Error response:', errorText);
    throw new Error(`Failed to fetch funding rates: ${res.status} ${errorText}`);
  }
  const data = await res.json();
  console.log('[indicatorsApi] Parsed data:', data);
  return data.fundingRates || [];
}

/**
 * Fetch whale activity data
 */
export async function fetchWhaleActivity(wallet?: string, limit = 50): Promise<WhaleActivity[]> {
  const params = new URLSearchParams({ limit: limit.toString() });
  if (wallet) params.set('wallet', wallet);

  const url = `/api/indicators/whale-tracker?${params.toString()}`;
  console.log('[indicatorsApi] Fetching whale activity from:', url);

  const res = await fetch(url, {
    cache: 'no-store'
  });

  console.log('[indicatorsApi] Whale response status:', res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error('[indicatorsApi] Whale error:', errorText);
    throw new Error(`Failed to fetch whale activity: ${res.status}`);
  }
  const data = await res.json();
  console.log('[indicatorsApi] Whale data:', data?.activities?.length, 'activities');
  return data.activities || [];
}

/**
 * Fetch Polymarket analytics data
 */
export async function fetchPolymarketData(category?: string): Promise<PolymarketEvent[]> {
  const params = new URLSearchParams();
  if (category) params.set('category', category);

  const url = `/api/indicators/polymarket?${params.toString()}`;
  console.log('[indicatorsApi] Fetching polymarket from:', url);

  const res = await fetch(url, {
    cache: 'no-store'
  });

  console.log('[indicatorsApi] Polymarket response status:', res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error('[indicatorsApi] Polymarket error:', errorText);
    throw new Error(`Failed to fetch Polymarket data: ${res.status}`);
  }
  const data = await res.json();
  console.log('[indicatorsApi] Polymarket data:', data?.events?.length, 'events');
  return data.events || [];
}

/**
 * Fetch index performance data
 */
export async function fetchIndexPerformance(indexName?: string): Promise<IndexPerformance[]> {
  const params = new URLSearchParams();
  if (indexName) params.set('index', indexName);

  const url = `/api/indicators/index-performance?${params.toString()}`;
  console.log('[indicatorsApi] Fetching index performance from:', url);

  const res = await fetch(url, {
    cache: 'no-store'
  });

  console.log('[indicatorsApi] Index response status:', res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error('[indicatorsApi] Index error:', errorText);
    throw new Error(`Failed to fetch index performance: ${res.status}`);
  }
  const data = await res.json();
  console.log('[indicatorsApi] Index data:', data?.indices?.length, 'indices');
  return data.indices || [];
}
