# API Overview

## Wallet APIs

GET /api/wallets/active        -> latest ranked wallets (cached ~60s)
POST /api/wallets/narrative    -> {wallets:[...]} => {narrative:string}
GET /api/cron/score            -> internal recompute (requires Authorization: Bearer <PRIMUS_INTERNAL_TOKEN>)

## Trading Indicators APIs

### Funding Rates
GET /api/indicators/funding-rates
Query params:
  - exchange (optional): Filter by specific exchange ('drift', 'mango', 'zeta')

Response:
```json
{
  "fundingRates": [
    {
      "exchange": "drift",
      "symbol": "SOL-PERP",
      "rate": 0.0015,
      "timestamp": "2025-10-28T12:00:00Z",
      "predictedRate": 0.0018
    }
  ],
  "metadata": {
    "count": 6,
    "avgRate": 0.00135,
    "sentiment": "neutral",
    "lastUpdated": "2025-10-28T12:00:00Z"
  }
}
```

### Whale Tracker
GET /api/indicators/whale-tracker
Query params:
  - wallet (optional): Filter by specific wallet address
  - limit (optional): Number of records to return (default: 50)

Response:
```json
{
  "activities": [
    {
      "wallet": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
      "txSignature": "abc123...xyz",
      "timestamp": "2025-10-28T12:00:00Z",
      "action": "buy",
      "amountUsd": 125000,
      "token": "SOL",
      "venue": "JUP"
    }
  ],
  "metadata": {
    "count": 50,
    "totalVolume": 12500000,
    "buyVolume": 7500000,
    "sellVolume": 5000000,
    "longShortRatio": 1.5,
    "lastUpdated": "2025-10-28T12:00:00Z"
  }
}
```

### Polymarket Analytics
GET /api/indicators/polymarket
Query params:
  - category (optional): Filter by category ('crypto', 'politics', 'sports')

Response:
```json
{
  "events": [
    {
      "eventId": "sol-eth-flip-2025",
      "title": "Will SOL flip ETH in TVL by end of 2025?",
      "category": "crypto",
      "yesPrice": 0.23,
      "volume24h": 145230,
      "timestamp": "2025-10-28T12:00:00Z"
    }
  ],
  "metadata": {
    "count": 6,
    "totalVolume24h": 1238020,
    "avgYesPrice": 0.535,
    "marketSentiment": "neutral",
    "lastUpdated": "2025-10-28T12:00:00Z"
  }
}
```

### Index Performance
GET /api/indicators/index-performance
Query params:
  - index (optional): Filter by specific index name

Response:
```json
{
  "indices": [
    {
      "indexName": "SOL",
      "value": 142.35,
      "timestamp": "2025-10-28T12:00:00Z",
      "constituentCount": 1,
      "change24h": 3.45
    }
  ],
  "metadata": {
    "count": 6,
    "bestPerformer": "SOLANA_DEFI",
    "worstPerformer": "SOLANA_MEME",
    "avgChange24h": 2.51,
    "correlations": [
      { "index": "ETH", "correlation": 0.75 },
      { "index": "BTC", "correlation": 0.82 }
    ],
    "lastUpdated": "2025-10-28T12:00:00Z"
  }
}
```
