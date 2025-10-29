# Trading Indicators Feature

## Overview

The Trading Indicators feature provides real-time analytics and market intelligence for Solana blockchain trading activity. This enhancement adds four powerful indicators to help traders and analysts make informed decisions.

## Features

### 1. Funding Rates Dashboard

Tracks funding rates from major Solana perpetual DEXs (Drift Protocol, Mango Markets, Zeta Markets).

**Key Metrics:**
- Average funding rate across all markets
- Market sentiment (Bullish/Bearish/Neutral)
- Number of tracked markets
- Current and predicted rates per market

**Use Cases:**
- Identify market sentiment trends
- Discover arbitrage opportunities between exchanges
- Predict price movements based on funding rate changes

**Data Source:** Currently using sample data. Ready for integration with:
- Drift Protocol API
- Mango Markets API
- Zeta Markets API

### 2. Whale Tracker

Monitors large wallet activity to track institutional and whale trading patterns.

**Key Metrics:**
- Total trading volume
- Long/Short ratio
- Recent whale activities
- Action distribution (Buy/Sell/Liquidity)

**Use Cases:**
- Follow smart money movements
- Identify accumulation/distribution patterns
- Track whale positioning before major moves

**Data Source:** Sample data. Can be connected to:
- Solana RPC for real-time transaction monitoring
- Helius webhooks for transaction filtering
- On-chain program account monitoring

### 3. Polymarket Analytics (Prediction Markets)

Tracks prediction market sentiment for Solana ecosystem events.

**Key Metrics:**
- 24-hour trading volume
- Average YES probability
- Market sentiment indicator
- Individual event probabilities

**Use Cases:**
- Gauge ecosystem sentiment
- Track major event expectations
- Correlate prediction markets with price action

**Data Source:** Sample Solana-focused events. Can integrate with:
- Polymarket API
- Solana-native prediction protocols
- Community sentiment aggregators

### 4. Index Performance Benchmark

Compares Solana ecosystem performance against other L1s and market indices.

**Key Metrics:**
- SOL vs BTC/ETH performance
- Solana DeFi sector performance
- Solana Meme sector performance
- Cross-chain correlations

**Use Cases:**
- Benchmark SOL against other assets
- Identify sector rotations
- Track capital flows between chains

**Data Source:** Sample data. Can integrate with:
- CoinGecko API
- Birdeye API for Solana tokens
- Jupiter aggregator for price feeds
- Custom index composition logic

## Technical Architecture

### Frontend Components

```
src/components/indicators/
├── FundingRates/
│   ├── FundingRatesCard.tsx       # Main component
│   └── FundingRatesChart.tsx      # Bar chart visualization
├── WhaleTracker/
│   ├── WhaleTrackerCard.tsx       # Main component
│   └── WhaleActivityChart.tsx     # Pie chart visualization
├── Polymarket/
│   ├── PolymarketCard.tsx         # Main component
│   └── PredictionChart.tsx        # Horizontal bar chart
└── IndexPerformance/
    ├── IndexPerformanceCard.tsx   # Main component
    └── IndexChart.tsx             # Bar chart with positive/negative colors
```

### API Endpoints

```
src/app/api/indicators/
├── funding-rates/route.ts
├── whale-tracker/route.ts
├── polymarket/route.ts
└── index-performance/route.ts
```

### Data Layer

```typescript
// src/lib/indicatorsApi.ts
- fetchFundingRates(exchange?)
- fetchWhaleActivity(wallet?, limit?)
- fetchPolymarketData(category?)
- fetchIndexPerformance(indexName?)
```

### Database Schema

See [CLICKHOUSE_SCHEMA.md](./CLICKHOUSE_SCHEMA.md) for complete schema definitions:
- `funding_rates` table
- `whale_activity` table
- `polymarket_events` table
- `index_performance` table

## Usage

### Accessing the Dashboard

Navigate to `/analytics` to view all trading indicators in a 2x2 grid layout.

### API Access

All indicators are available via REST API. See [API_OVERVIEW.md](./API_OVERVIEW.md) for complete documentation.

Example:
```bash
# Get funding rates from Drift Protocol
curl https://primusinsights.com/api/indicators/funding-rates?exchange=drift

# Get recent whale activity
curl https://primusinsights.com/api/indicators/whale-tracker?limit=20
```

## Data Refresh Rates

- **Funding Rates**: Every 60 seconds
- **Whale Tracker**: Every 30 seconds
- **Polymarket Analytics**: Every 2 minutes
- **Index Performance**: Every 60 seconds

## Customization

### Adding New Exchanges to Funding Rates

1. Update the API endpoint in `src/app/api/indicators/funding-rates/route.ts`
2. Add exchange integration logic
3. Update the exchange filter dropdown in `FundingRatesCard.tsx`

### Adding New Indices

1. Update `src/app/api/indicators/index-performance/route.ts`
2. Add index calculation logic
3. Indices will automatically appear in the dashboard

### Connecting Real Data Sources

Currently using sample data. To connect real data:

1. **Funding Rates**: Integrate with DEX APIs
2. **Whale Activity**: Connect to ClickHouse `whale_activity` table
3. **Polymarket**: Integrate Polymarket API or similar
4. **Index Performance**: Use price feeds from Birdeye/CoinGecko

## Next Steps

### Short Term (Phase 1)
- [ ] Connect to Drift Protocol API for real funding rates
- [ ] Integrate Helius webhooks for whale tracking
- [ ] Add real-time SSE updates to whale tracker
- [ ] Implement caching with Vercel KV

### Medium Term (Phase 2)
- [ ] Add historical charts (7d/30d trends)
- [ ] Implement alert system for funding rate thresholds
- [ ] Add whale wallet labeling/tagging
- [ ] Create custom index builder

### Long Term (Phase 3)
- [ ] ML-based funding rate predictions
- [ ] Whale behavior pattern recognition
- [ ] Cross-chain correlation analysis
- [ ] Custom indicator builder for users

## Technologies Used

- **Frontend**: React 19, Next.js 15
- **Charts**: Recharts
- **Data Fetching**: React Hooks (useEffect + fetch)
- **Styling**: CSS Variables with Bloomberg terminal theme
- **Database**: ClickHouse (schema ready, sample data in use)

## Performance Considerations

- Client-side caching with auto-refresh intervals
- Lazy loading of chart components
- Efficient ClickHouse queries with TTL policies
- Server-side caching with Vercel KV (ready for implementation)

## Contributing

To add a new indicator:

1. Create component folder in `src/components/indicators/`
2. Create API route in `src/app/api/indicators/`
3. Add TypeScript types to `src/lib/indicatorsApi.ts`
4. Update ClickHouse schema in `docs/CLICKHOUSE_SCHEMA.md`
5. Add to analytics page in `src/app/analytics/page.tsx`
6. Document in `docs/API_OVERVIEW.md`

---

© 2025 Primus Systems
