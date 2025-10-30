import { NextResponse } from 'next/server';

/**
 * GET /api/indicators/sol-price
 * Fetches live SOL price data from CoinGecko API
 *
 * Returns:
 * - price: Current SOL price in USD
 * - change24h: 24-hour price change percentage
 * - marketCap: Total market capitalization
 * - volume24h: 24-hour trading volume
 * - lastUpdated: Timestamp of last update
 */
export async function GET() {
  try {
    console.log('[SOL Price API] Fetching from CoinGecko...');

    // CoinGecko API - Free tier, no API key required
    // Rate limit: 50 calls/minute
    const response = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true&include_last_updated_at=true',
      {
        next: { revalidate: 60 }, // Cache for 60 seconds
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('[SOL Price API] CoinGecko response:', data);

    // Extract Solana data
    const solData = data.solana;

    if (!solData) {
      throw new Error('Solana data not found in CoinGecko response');
    }

    // Format response
    const priceData = {
      price: solData.usd,
      change24h: solData.usd_24h_change || 0,
      marketCap: solData.usd_market_cap || 0,
      volume24h: solData.usd_24h_vol || 0,
      lastUpdated: solData.last_updated_at
        ? new Date(solData.last_updated_at * 1000).toISOString()
        : new Date().toISOString(),
    };

    console.log('[SOL Price API] Formatted data:', priceData);

    return NextResponse.json(priceData);
  } catch (error) {
    console.error('[SOL Price API] Error fetching price:', error);

    // Return fallback data on error
    return NextResponse.json(
      {
        price: 185.20, // Approximate current price
        change24h: 2.1,
        marketCap: 87000000000,
        volume24h: 3200000000,
        lastUpdated: new Date().toISOString(),
        error: 'Using fallback data',
      },
      { status: 200 } // Still return 200 to avoid breaking the UI
    );
  }
}
