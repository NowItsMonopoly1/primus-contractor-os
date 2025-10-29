import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/indicators/whale-tracker
 * Returns whale activity from Solana blockchain
 *
 * Query params:
 * - wallet (optional): Filter by specific wallet address
 * - limit (optional): Number of records to return (default: 50)
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const wallet = searchParams.get('wallet');
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    // TODO: Replace with actual ClickHouse query from whale_activity table
    // For now, returning sample whale activity data
    const sampleWallets = [
      '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
      '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
      'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
      '4RAcHzXqbp8NbGRzZb5rVZKrT95CvG6bq8FNmcFpump',
    ];

    const actions = ['buy', 'sell', 'provide_liquidity', 'remove_liquidity'] as const;
    const tokens = ['SOL', 'USDC', 'JTO', 'JUP', 'BONK', 'WIF', 'PYTH'];
    const venues = ['JUP', 'Raydium', 'Orca', 'Drift', 'Phoenix'];

    const sampleData = Array.from({ length: limit }, (_, i) => {
      const randomWallet = sampleWallets[Math.floor(Math.random() * sampleWallets.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      const token = tokens[Math.floor(Math.random() * tokens.length)];
      const venue = venues[Math.floor(Math.random() * venues.length)];
      const amountUsd = Math.random() * 500000 + 50000; // $50k - $550k

      return {
        wallet: randomWallet,
        txSignature: `${Math.random().toString(36).substring(2, 15)}...${Math.random().toString(36).substring(2, 7)}`,
        timestamp: new Date(Date.now() - i * 60000 * 15).toISOString(), // 15 min intervals
        action,
        amountUsd,
        token,
        venue,
      };
    });

    // Filter by wallet if provided
    const activities = wallet
      ? sampleData.filter((activity) => activity.wallet === wallet)
      : sampleData;

    // Calculate aggregate metrics
    const totalVolume = activities.reduce((sum, a) => sum + a.amountUsd, 0);
    const buyVolume = activities
      .filter((a) => a.action === 'buy')
      .reduce((sum, a) => sum + a.amountUsd, 0);
    const sellVolume = activities
      .filter((a) => a.action === 'sell')
      .reduce((sum, a) => sum + a.amountUsd, 0);

    const longShortRatio = sellVolume > 0 ? buyVolume / sellVolume : buyVolume > 0 ? 999 : 1;

    return NextResponse.json({
      activities,
      metadata: {
        count: activities.length,
        totalVolume,
        buyVolume,
        sellVolume,
        longShortRatio: parseFloat(longShortRatio.toFixed(2)),
        lastUpdated: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error fetching whale activity:', error);
    return NextResponse.json(
      { error: 'Failed to fetch whale activity' },
      { status: 500 }
    );
  }
}
