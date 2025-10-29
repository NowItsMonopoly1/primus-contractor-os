import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/indicators/polymarket
 * Returns Polymarket prediction market data (adapted for Solana ecosystem)
 *
 * Query params:
 * - category (optional): Filter by category (e.g., 'crypto', 'politics', 'sports')
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');

    // TODO: Replace with actual Polymarket API integration or similar prediction markets on Solana
    // For now, returning sample prediction market data relevant to Solana ecosystem
    const sampleData = [
      {
        eventId: 'sol-eth-flip-2025',
        title: 'Will SOL flip ETH in TVL by end of 2025?',
        category: 'crypto',
        yesPrice: 0.23,
        volume24h: 145230,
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
        eventId: 'jup-airdrop-2',
        title: 'Will Jupiter announce JUP Airdrop #2 in Q1 2025?',
        category: 'crypto',
        yesPrice: 0.81,
        volume24h: 234100,
        timestamp: new Date().toISOString(),
      },
      {
        eventId: 'sol-price-300',
        title: 'Will SOL reach $300 by June 2025?',
        category: 'crypto',
        yesPrice: 0.42,
        volume24h: 567890,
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
        eventId: 'solana-mobile-2',
        title: 'Will Solana Mobile Chapter 2 sell 500k+ units?',
        category: 'crypto',
        yesPrice: 0.35,
        volume24h: 78900,
        timestamp: new Date().toISOString(),
      },
    ];

    // Filter by category if provided
    const events = category
      ? sampleData.filter((event) => event.category.toLowerCase() === category.toLowerCase())
      : sampleData;

    // Sort by 24h volume descending
    events.sort((a, b) => b.volume24h - a.volume24h);

    // Calculate aggregate metrics
    const totalVolume = events.reduce((sum, e) => sum + e.volume24h, 0);
    const avgYesPrice = events.reduce((sum, e) => sum + e.yesPrice, 0) / events.length;

    return NextResponse.json({
      events,
      metadata: {
        count: events.length,
        totalVolume24h: totalVolume,
        avgYesPrice: parseFloat(avgYesPrice.toFixed(3)),
        marketSentiment: avgYesPrice > 0.6 ? 'bullish' : avgYesPrice < 0.4 ? 'bearish' : 'neutral',
        lastUpdated: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error fetching Polymarket data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch Polymarket data' },
      { status: 500 }
    );
  }
}
