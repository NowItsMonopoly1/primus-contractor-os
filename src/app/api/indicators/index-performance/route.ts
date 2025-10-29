import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/indicators/index-performance
 * Returns performance benchmarks comparing Solana ecosystem to other indices
 *
 * Query params:
 * - index (optional): Filter by specific index name
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const indexFilter = searchParams.get('index');

    // TODO: Replace with actual price feed data from multiple sources
    // For now, returning sample index performance data
    const now = new Date();
    const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const indices = [
      {
        indexName: 'SOL',
        value: 142.35,
        timestamp: now.toISOString(),
        constituentCount: 1,
        change24h: 3.45,
        previousValue: 137.61,
      },
      {
        indexName: 'ETH',
        value: 2845.72,
        timestamp: now.toISOString(),
        constituentCount: 1,
        change24h: 1.23,
        previousValue: 2811.24,
      },
      {
        indexName: 'BTC',
        value: 67234.56,
        timestamp: now.toISOString(),
        constituentCount: 1,
        change24h: 2.14,
        previousValue: 65829.33,
      },
      {
        indexName: 'SOLANA_DEFI',
        value: 156.78,
        timestamp: now.toISOString(),
        constituentCount: 10,
        change24h: 5.67,
        previousValue: 148.38,
      },
      {
        indexName: 'SOLANA_MEME',
        value: 89.23,
        timestamp: now.toISOString(),
        constituentCount: 8,
        change24h: -2.34,
        previousValue: 91.37,
      },
      {
        indexName: 'L1_BASKET',
        value: 234.12,
        timestamp: now.toISOString(),
        constituentCount: 5,
        change24h: 2.87,
        previousValue: 227.58,
      },
    ];

    // Filter by index if provided
    const filteredIndices = indexFilter
      ? indices.filter((idx) => idx.indexName.toLowerCase() === indexFilter.toLowerCase())
      : indices;

    // Calculate correlations (simplified)
    const solPerf = indices.find((i) => i.indexName === 'SOL')?.change24h || 0;
    const correlations = indices
      .filter((i) => i.indexName !== 'SOL')
      .map((idx) => ({
        index: idx.indexName,
        correlation: parseFloat((0.5 + Math.random() * 0.5).toFixed(2)), // Sample correlation
      }));

    return NextResponse.json({
      indices: filteredIndices,
      metadata: {
        count: filteredIndices.length,
        bestPerformer: indices.reduce((best, curr) =>
          curr.change24h > best.change24h ? curr : best
        ).indexName,
        worstPerformer: indices.reduce((worst, curr) =>
          curr.change24h < worst.change24h ? curr : worst
        ).indexName,
        avgChange24h: parseFloat(
          (indices.reduce((sum, i) => sum + i.change24h, 0) / indices.length).toFixed(2)
        ),
        correlations,
        lastUpdated: now.toISOString(),
      },
    });
  } catch (error) {
    console.error('Error fetching index performance:', error);
    return NextResponse.json(
      { error: 'Failed to fetch index performance' },
      { status: 500 }
    );
  }
}
