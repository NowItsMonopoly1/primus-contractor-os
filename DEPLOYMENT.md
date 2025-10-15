# Primus Insights — Deployment Guide

## ✅ Local Development Complete

The application is running at **http://localhost:3000** with all features working:

- ✅ Homepage with $28 pricing and institutional branding
- ✅ `/wallets` - AI whale rankings with transparent scoring
- ✅ `/analytics` - Placeholder for future analytics
- ✅ `/api/wallets/active` - Ranked wallet data
- ✅ `/api/wallets/narrative` - AI narrative generation
- ✅ `/api/cron/score` - Scoring recompute endpoint

## Production Deployment Steps

### 1. Link to Vercel Project

```bash
cd /c/Users/Donte/PrimusInsights

# Ensure correct project linkage
rm -rf .vercel
vercel link
# Choose: nowitsmonopoly1's projects → ui
```

### 2. Configure Environment Variables

In Vercel Dashboard or via CLI:

```bash
# Pull existing env vars (if any)
vercel env pull .env.local

# OR set new ones:
vercel env add PRIMUS_INTERNAL_TOKEN
# Enter a secure random token for cron auth

# Vercel KV (create via Vercel dashboard if not exists)
vercel env add KV_URL
vercel env add KV_REST_API_URL
vercel env add KV_REST_API_TOKEN
vercel env add KV_REST_API_READ_ONLY_TOKEN

# ClickHouse (when ready)
vercel env add CLICKHOUSE_URL
vercel env add CLICKHOUSE_USER
vercel env add CLICKHOUSE_PASSWORD

# Stripe (when ready)
vercel env add STRIPE_SECRET_KEY
vercel env add STRIPE_PRICE_ANALYST_28
vercel env add STRIPE_PRICE_QUANT_249
vercel env add STRIPE_PRICE_ENTERPRISE
```

### 3. Deploy to Production

```bash
# Deploy
vercel --prod

# Or with force flag
vercel --prod --force --yes
```

### 4. Verify Deployment

- Visit **https://primusinsights.com**
- Check homepage loads with $28 pricing
- Test `/wallets` page
- Verify API endpoints:
  - https://primusinsights.com/api/wallets/active
  - https://primusinsights.com/api/wallets/narrative (POST)

### 5. Enable Vercel Cron

The `vercel.json` already configures:
```json
{
  "crons": [
    { "path": "/api/cron/score", "schedule": "*/15 * * * *" }
  ]
}
```

After deployment, verify cron is active in Vercel Dashboard → Project → Cron Jobs

## Acceptance Checklist

- [ ] **Homepage** renders with pricing showing **$28** base tier
- [ ] **/wallets** shows ranked wallets + AI narrative
- [ ] **/api/wallets/active** returns transparent scoring fields + score
- [ ] **/api/wallets/narrative** returns institutional narrative
- [ ] **Vercel Cron** configured → `/api/cron/score` runs every 15 minutes
- [ ] **No Discord/Telegram** anywhere (institutional brand preserved)
- [ ] **Emerald + gold theme** renders correctly
- [ ] **Domain primusinsights.com** resolves correctly

## Post-Deployment Tasks

### Phase 2: Real Data Integration

1. **ClickHouse Setup**
   - Create tables for wallet transactions
   - Implement feature computation queries
   - Replace SAMPLE data in `/api/wallets/active/route.ts`

2. **Helius Ingestion**
   - Set up webhook endpoints
   - Stream transaction data to ClickHouse
   - Document in `docs/INGESTION.md`

3. **Confidence Classifier**
   - Train LightGBM/CatBoost model
   - Add confidence threshold filtering
   - Persist model to object storage

### Phase 3: Billing & Monetization

1. **Stripe Integration**
   - Create products in Stripe dashboard
   - Get price IDs and add to env vars
   - Implement checkout flows
   - Add subscription management UI

2. **User Authentication**
   - Add NextAuth.js or Clerk
   - Implement subscription checks
   - Gate API access by tier

### Phase 4: Advanced Features

1. **Weight Customization**
   - Add UI sliders for score weights
   - Persist user profiles to KV
   - Recalculate scores on-demand

2. **Analytics Dashboard**
   - Sector rotation tracking
   - Correlation heatmaps
   - Cross-chain exposure analysis

3. **API Keys & Rate Limiting**
   - Issue API keys per user
   - Implement rate limiting (Upstash)
   - Add usage metering for billing

## Troubleshooting

### KV Cache Errors
If you see KV errors, the mock implementation will fall back to in-memory cache. For production, ensure Vercel KV is provisioned and env vars are set.

### Module Resolution Errors
If imports fail, verify `tsconfig.json` has:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  }
}
```

### Cron Authentication
The `/api/cron/score` endpoint requires:
```
Authorization: Bearer <PRIMUS_INTERNAL_TOKEN>
```

Test locally:
```bash
export PRIMUS_INTERNAL_TOKEN=your-token
npm run score:local
```

---

**Built with Claude Code**
© 2025 Primus Systems
