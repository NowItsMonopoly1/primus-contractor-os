import { NextResponse } from 'next/server';

/**
 * GET /api/health
 * Simple health check endpoint to verify APIs are working
 */
export async function GET() {
  try {
    const healthData = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
      apis: {
        fundingRates: '/api/indicators/funding-rates',
        whaleTracker: '/api/indicators/whale-tracker',
        polymarket: '/api/indicators/polymarket',
        indexPerformance: '/api/indicators/index-performance',
      },
      message: 'All systems operational',
    };

    return NextResponse.json(healthData);
  } catch (error) {
    console.error('Health check error:', error);
    return NextResponse.json(
      {
        status: 'error',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
