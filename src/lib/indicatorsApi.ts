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

  const res = await fetch(`/api/indicators/funding-rates?${params.toString()}`, {
    cache: 'no-store'
  });

  if (!res.ok) throw new Error('Failed to fetch funding rates');
  const data = await res.json();
  return data.fundingRates || [];
}

/**
 * Fetch whale activity data
 */
export async function fetchWhaleActivity(wallet?: string, limit = 50): Promise<WhaleActivity[]> {
  const params = new URLSearchParams({ limit: limit.toString() });
  if (wallet) params.set('wallet', wallet);

  const res = await fetch(`/api/indicators/whale-tracker?${params.toString()}`, {
    cache: 'no-store'
  });

  if (!res.ok) throw new Error('Failed to fetch whale activity');
  const data = await res.json();
  return data.activities || [];
}

/**
 * Fetch Polymarket analytics data
 */
export async function fetchPolymarketData(category?: string): Promise<PolymarketEvent[]> {
  const params = new URLSearchParams();
  if (category) params.set('category', category);

  const res = await fetch(`/api/indicators/polymarket?${params.toString()}`, {
    cache: 'no-store'
  });

  if (!res.ok) throw new Error('Failed to fetch Polymarket data');
  const data = await res.json();
  return data.events || [];
}

/**
 * Fetch index performance data
 */
export async function fetchIndexPerformance(indexName?: string): Promise<IndexPerformance[]> {
  const params = new URLSearchParams();
  if (indexName) params.set('index', indexName);

  const res = await fetch(`/api/indicators/index-performance?${params.toString()}`, {
    cache: 'no-store'
  });

  if (!res.ok) throw new Error('Failed to fetch index performance');
  const data = await res.json();
  return data.indices || [];
}
