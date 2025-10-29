import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/indicators/funding-rates
 * Returns funding rates from Solana perpetual DEXs
 *
 * Query params:
 * - exchange (optional): Filter by specific exchange (e.g., 'drift', 'mango', 'zeta')
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const exchange = searchParams.get('exchange');

    // TODO: Replace with actual ClickHouse query
    // For now, returning sample data based on popular Solana perpetual exchanges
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

    // Filter by exchange if provided
    const fundingRates = exchange
      ? sampleData.filter((fr) => fr.exchange.toLowerCase() === exchange.toLowerCase())
      : sampleData;

    // Calculate sentiment metrics
    const avgRate = fundingRates.reduce((sum, fr) => sum + fr.rate, 0) / fundingRates.length;
    const sentiment = avgRate > 0.002 ? 'bullish' : avgRate < -0.001 ? 'bearish' : 'neutral';

    return NextResponse.json({
      fundingRates,
      metadata: {
        count: fundingRates.length,
        avgRate,
        sentiment,
        lastUpdated: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error fetching funding rates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch funding rates' },
      { status: 500 }
    );
  }
}
