# ClickHouse Schema for Primus Insights

## Overview

This document describes the ClickHouse database schema for storing and computing wallet features used in the Primus scoring system.

## Tables

### 1. wallet_features_24h (Main Feature Store)

Stores computed metrics for each wallet at 24-hour granularity.

```sql
CREATE TABLE IF NOT EXISTS wallet_features_24h (
  wallet String,
  label  String,
  ts     DateTime DEFAULT now(),
  vol24h Float64,
  pnl7d  Float64,
  alpha  Float64,
  consistency Float64,
  velocity    Float64,
  efficiency  Float64,
  entropy     Float64
)
ENGINE = MergeTree
ORDER BY (wallet, ts)
TTL ts + INTERVAL 14 DAY;
```

**Field Definitions:**

- `wallet`: Wallet address (e.g., Solana public key)
- `label`: Human-readable label (e.g., "Smart LP #12", "Fund MM")
- `ts`: Timestamp of metric computation
- `vol24h`: 24-hour trading volume (USD)
- `pnl7d`: 7-day realized profit/loss (USD)
- `alpha`: Risk-adjusted returns vs market (Sharpe-like)
- `consistency`: Win rate or trade success percentage (0-1)
- `velocity`: Trades per day or position turnover
- `efficiency`: Capital efficiency (returns / capital deployed)
- `entropy`: Token diversification metric (higher = more scattered)

**TTL Policy:** Data older than 14 days is automatically deleted.

---

### 2. wallet_features_latest (Materialized View)

Provides fast access to the most recent metrics for each wallet.

```sql
CREATE MATERIALIZED VIEW IF NOT EXISTS wallet_features_latest
ENGINE = ReplacingMergeTree()
ORDER BY wallet AS
SELECT *
FROM wallet_features_24h
QUALIFY row_number() OVER (PARTITION BY wallet ORDER BY ts DESC) = 1;
```

**Usage:** The API queries this view for O(1) access to latest data per wallet.

---

## Metric Computation Pipeline

### Step 1: Raw Transaction Ingestion

Ingest transaction data from Helius webhooks or RPC polling:

```sql
CREATE TABLE IF NOT EXISTS wallet_transactions (
  wallet String,
  signature String,
  block_time DateTime,
  tx_type String,  -- 'swap', 'transfer', 'provide_liquidity', etc.
  amount_in Float64,
  amount_out Float64,
  token_in String,
  token_out String,
  success UInt8
)
ENGINE = MergeTree
ORDER BY (wallet, block_time)
PARTITION BY toYYYYMM(block_time)
TTL block_time + INTERVAL 90 DAY;
```

### Step 2: Compute Features (Scheduled Job)

Run this query every 15 minutes to refresh `wallet_features_24h`:

```sql
INSERT INTO wallet_features_24h (wallet, label, vol24h, pnl7d, alpha, consistency, velocity, efficiency, entropy)
SELECT
  wallet,
  -- Label assignment logic (can be enriched from external data)
  multiIf(
    vol24h > 50000000, 'Mega Whale',
    vol24h > 10000000, 'Large Trader',
    vol24h > 1000000, 'Active Trader',
    'Retail'
  ) as label,

  -- 24h volume
  sumIf(amount_out, block_time > now() - INTERVAL 24 HOUR) as vol24h,

  -- 7d PnL (simplified: sum of amount_out - amount_in)
  sumIf(amount_out - amount_in, block_time > now() - INTERVAL 7 DAY) as pnl7d,

  -- Alpha (placeholder: use Sharpe-like calculation with market benchmark)
  (pnl7d / nullIf(vol24h, 0)) * 10 as alpha,

  -- Consistency (win rate: successful swaps / total swaps)
  avgIf(success, tx_type = 'swap' AND block_time > now() - INTERVAL 7 DAY) as consistency,

  -- Velocity (trades per day)
  countIf(tx_type = 'swap' AND block_time > now() - INTERVAL 7 DAY) / 7.0 as velocity,

  -- Efficiency (returns per unit volume)
  pnl7d / nullIf(vol24h, 0) as efficiency,

  -- Entropy (token diversity using Shannon entropy)
  -- Simplified: unique tokens / total trades (lower = more focused)
  uniqExact(token_out) / nullIf(count(*), 0) as entropy

FROM wallet_transactions
WHERE block_time > now() - INTERVAL 7 DAY
  AND wallet != ''
GROUP BY wallet
HAVING vol24h > 10000;  -- Filter low-volume wallets
```

---

## Query Performance Optimization

### Indexes

```sql
-- Speed up wallet lookups
ALTER TABLE wallet_features_24h ADD INDEX idx_wallet (wallet) TYPE bloom_filter GRANULARITY 4;

-- Speed up time-range queries
ALTER TABLE wallet_features_24h ADD INDEX idx_ts (ts) TYPE minmax GRANULARITY 1;
```

### Materialized View Refresh

The `wallet_features_latest` view auto-updates on `INSERT` to `wallet_features_24h`. No manual refresh needed.

---

## API Integration

The Primus API (`/api/wallets/active`) queries the latest view:

```typescript
const result = await client.query({
  query: `
    SELECT
      wallet as addr,
      label,
      vol24h,
      pnl7d,
      alpha,
      consistency,
      velocity,
      efficiency,
      entropy
    FROM wallet_features_latest
    WHERE vol24h > 10000
    ORDER BY vol24h DESC
    LIMIT 200
  `,
  format: 'JSONEachRow'
});
```

**Fallback:** If ClickHouse is unavailable, the API uses `SAMPLE` data for testing.

---

## Maintenance

### Monitoring

```sql
-- Check table sizes
SELECT
  table,
  formatReadableSize(sum(bytes)) as size,
  sum(rows) as rows
FROM system.parts
WHERE database = 'default' AND table LIKE 'wallet_%'
GROUP BY table;

-- Check latest feature computation time
SELECT max(ts) as latest_computation FROM wallet_features_24h;
```

### Manual Recompute

To force a full recompute of all features:

```sql
TRUNCATE TABLE wallet_features_24h;
-- Re-run the INSERT query from Step 2
```

---

## Next Steps

1. **Enhance Alpha Calculation**: Implement proper Sharpe ratio with market benchmark (e.g., SOL/USD returns).
2. **Add Confidence Score**: Store ML-based confidence in `wallet_features_24h` for better filtering.
3. **Backfill Historical Data**: Populate older data for trend analysis.
4. **Add Real-Time Updates**: Use Helius webhooks to update features in near real-time.

---

## Trading Indicators Tables

### 3. funding_rates

Stores funding rates from Solana perpetual DEXs (Drift, Mango Markets, Zeta Markets).

```sql
CREATE TABLE IF NOT EXISTS funding_rates (
  exchange String,
  symbol String,
  rate Float64,
  timestamp DateTime DEFAULT now(),
  predicted_rate Float64
)
ENGINE = MergeTree
ORDER BY (exchange, symbol, timestamp)
TTL timestamp + INTERVAL 30 DAY;
```

**Field Definitions:**

- `exchange`: Exchange name ('drift', 'mango', 'zeta')
- `symbol`: Trading pair (e.g., 'SOL-PERP', 'BTC-PERP')
- `rate`: Current funding rate (as decimal, e.g., 0.0015 = 0.15%)
- `timestamp`: Time of rate capture
- `predicted_rate`: ML-predicted next funding rate

**Usage:** Query this table to display funding rate trends and calculate market sentiment.

---

### 4. whale_activity

Tracks large wallet transactions for whale monitoring.

```sql
CREATE TABLE IF NOT EXISTS whale_activity (
  wallet String,
  tx_signature String,
  timestamp DateTime DEFAULT now(),
  action String,  -- 'buy', 'sell', 'provide_liquidity', 'remove_liquidity'
  amount_usd Float64,
  token String,
  venue String
)
ENGINE = MergeTree
ORDER BY (wallet, timestamp)
PARTITION BY toYYYYMM(timestamp)
TTL timestamp + INTERVAL 90 DAY;
```

**Field Definitions:**

- `wallet`: Wallet address
- `tx_signature`: Transaction signature on Solana
- `timestamp`: Transaction time
- `action`: Type of activity
- `amount_usd`: USD value of transaction
- `token`: Token symbol (e.g., 'SOL', 'USDC')
- `venue`: DEX or protocol used (e.g., 'JUP', 'Raydium')

**Usage:** Track whale behavior patterns and aggregate long/short ratios.

---

### 5. polymarket_events

Stores prediction market data for Solana ecosystem events.

```sql
CREATE TABLE IF NOT EXISTS polymarket_events (
  event_id String,
  title String,
  category String,
  yes_price Float64,
  volume_24h Float64,
  timestamp DateTime DEFAULT now()
)
ENGINE = MergeTree
ORDER BY (event_id, timestamp)
TTL timestamp + INTERVAL 90 DAY;
```

**Field Definitions:**

- `event_id`: Unique event identifier
- `title`: Event description
- `category`: Event category (e.g., 'crypto', 'politics')
- `yes_price`: Current YES probability (0-1)
- `volume_24h`: 24-hour trading volume
- `timestamp`: Time of data capture

**Usage:** Analyze market sentiment and track prediction accuracy.

---

### 6. index_performance

Stores performance metrics for various blockchain indices.

```sql
CREATE TABLE IF NOT EXISTS index_performance (
  index_name String,
  value Float64,
  timestamp DateTime DEFAULT now(),
  constituent_count UInt16
)
ENGINE = MergeTree
ORDER BY (index_name, timestamp)
TTL timestamp + INTERVAL 90 DAY;
```

**Field Definitions:**

- `index_name`: Index identifier (e.g., 'SOL', 'ETH', 'SOLANA_DEFI')
- `value`: Current index value
- `timestamp`: Time of calculation
- `constituent_count`: Number of assets in index

**Usage:** Compare Solana ecosystem performance against other L1s and indices.

---

© 2025 Primus Systems
