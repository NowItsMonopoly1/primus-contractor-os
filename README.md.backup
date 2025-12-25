# Primus Insights — Institutional Wallet Intelligence

AI-decoded on-chain intelligence with transparent, investor-grade scoring.

## Project Status: MVP Complete ✅

**Institutional-only SaaS** with emerald + gold enterprise theme, $28 base pricing, and no Discord/Telegram features.

## Features

- **Transparent Wallet Scoring**: Multi-factor ranking with published weights
- **AI Narrative Generation**: Automated institutional-grade analysis
- **Real-time Rankings**: Wallet intelligence refreshed every 15 minutes
- **Clean Architecture**: Next.js 15 + TypeScript + ClickHouse + Vercel KV

## Stack

- **Frontend**: Next.js 15.5.4, React 19, TypeScript 5.9
- **Backend**: Next.js API Routes (Edge-optimized)
- **Database**: ClickHouse (analytics) + Vercel KV (cache)
- **Payments**: Stripe
- **Deployment**: Vercel with cron jobs

## Local Development

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.local.example .env.local
# (Fill in your Vercel KV, ClickHouse, and Stripe credentials)

# Start dev server
npm run dev

# Visit http://localhost:3000
```

## API Endpoints

- `GET /api/wallets/active` - Latest ranked wallets (cached ~60s)
- `POST /api/wallets/narrative` - AI narrative generation
- `GET /api/cron/score` - Internal scoring recompute (auth required)

See [docs/API_OVERVIEW.md](docs/API_OVERVIEW.md) for details.

## Scoring Formula

```
SCORE = 0.35·Z(vol24h) + 0.25·Z(pnl7d) + 0.15·Z(alpha) +
        0.10·Z(consistency) + 0.07·Z(velocity) +
        0.05·Z(efficiency) + 0.03·(1 - entropy)
```

Where Z() is z-score standardization. See [docs/PRIMUS_SCORING.md](docs/PRIMUS_SCORING.md).

## Deployment

```bash
# Link to Vercel project
vercel link

# Pull environment variables
vercel env pull .env.local

# Deploy to production
vercel --prod
```

## Pricing Tiers

- **Analyst**: $28/month - Core wallet intelligence
- **Quant**: $249/month - Advanced analytics + API access
- **Enterprise**: Custom - White-label + dedicated infrastructure

## Architecture

```
Helius/Webhooks → ClickHouse (features) → Score Cron → KV Snapshot → API → UI
```

Vercel Cron triggers `/api/cron/score` every 15 minutes.

## Next Steps

1. Replace SAMPLE data with real ClickHouse queries
2. Add confidence classifier (LightGBM/CatBoost)
3. Implement Stripe checkout flows
4. Add weight customization UI (persist to KV)
5. Document ingestion pipeline (Helius → ClickHouse)

---

© 2025 Primus Systems
