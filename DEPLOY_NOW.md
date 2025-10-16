# 🚀 Primus Insights — Production Deployment Commands

## Pre-Deployment Checklist

- ✅ Code committed to git (main branch)
- ✅ ClickHouse integration ready (graceful fallback to SAMPLE)
- ✅ Confidence filtering implemented
- ✅ All tests passing locally

---

## Step 1: Link to Correct Vercel Project

**CRITICAL:** Link to the **same** project that owns primusinsights.com domain.

```bash
cd /c/Users/Donte/PrimusInsights
pwd  # MUST show: /c/Users/Donte/PrimusInsights

# Clean any existing linkage
rm -rf .vercel

# Link to the correct project
vercel link
# ↓ Interactive prompts:
# ? Set up and deploy "~/PrimusInsights"? [Y/n] y
# ? Which scope? → Choose: nowitsmonopoly1's projects
# ? Link to existing project? [Y/n] y
# ? What's the name of your existing project? → ui

echo "✅ Linked to project"
```

---

## Step 2: Configure Environment Variables

### Required Variables

```bash
# Generate secure token for cron auth
INTERNAL_TOKEN=$(openssl rand -hex 32 2>/dev/null || echo "changeme-$(date +%s)")
echo "Generated token: $INTERNAL_TOKEN"

# Set environment variables in Vercel (production only)
vercel env add PRIMUS_INTERNAL_TOKEN production
# Paste: $INTERNAL_TOKEN

# Vercel KV (if you have it provisioned)
vercel env add KV_REST_API_URL production
vercel env add KV_REST_API_TOKEN production
vercel env add KV_REST_API_READ_ONLY_TOKEN production

# ClickHouse (optional for now - will use SAMPLE fallback)
vercel env add CLICKHOUSE_URL production
vercel env add CLICKHOUSE_USER production
vercel env add CLICKHOUSE_PASSWORD production

# Stripe (optional for now - billing not yet implemented)
vercel env add STRIPE_SECRET_KEY production
vercel env add STRIPE_PRICE_ANALYST_28 production
vercel env add STRIPE_PRICE_QUANT_249 production
vercel env add STRIPE_PRICE_ENTERPRISE production
```

### Quick Setup (Minimum Required)

If you want to deploy **NOW** with just the essentials:

```bash
# Only set the cron token (others will use fallbacks)
vercel env add PRIMUS_INTERNAL_TOKEN production
# Enter a secure random value

# Pull env locally for testing
vercel env pull .env.local
```

---

## Step 3: Deploy to Production

```bash
cd /c/Users/Donte/PrimusInsights

# Option A: Standard deployment
vercel --prod

# Option B: Force deployment (recommended for first deploy)
vercel --prod --force --yes

# ↓ Expected output:
# 🔍  Inspect: https://vercel.com/...
# ✅  Production: https://primusinsights.com [DEPLOYED]
```

**Save the production URL** - you'll need it for testing.

---

## Step 4: Verify Deployment

### Test Homepage

```bash
PROD_URL="https://primusinsights.com"

# Check homepage loads
curl -sS "$PROD_URL" | grep -i "primus" | head -3

# Should see: "Primus Insights", "$28", "Primus Systems"
```

### Test API Endpoints

```bash
# 1. Get wallet rankings
curl -sS "$PROD_URL/api/wallets/active" | head -c 500
# Should return: {"asOf":"...", "method":"Primus Score v1...", "wallets":[...]}

# 2. Test AI narrative
curl -sS -X POST "$PROD_URL/api/wallets/narrative" \
  -H "Content-Type: application/json" \
  -d '{"wallets":[{"vol24h":35400000,"pnl7d":583200,"alpha":1.31,"consistency":0.67,"velocity":0.49,"efficiency":0.78,"entropy":0.19}]}' | head -c 300
# Should return: {"narrative":"AI shortlist highlights..."}

# 3. Test cron endpoint (requires auth)
curl -i -H "Authorization: Bearer YOUR_PRIMUS_INTERNAL_TOKEN" \
  "$PROD_URL/api/cron/score"
# Should return: 200 OK {"ok":true,"count":4,"timestamp":"..."}
```

### Verify Vercel Cron

1. Go to Vercel Dashboard → Your Project → **Cron Jobs**
2. You should see:
   - Path: `/api/cron/score`
   - Schedule: `*/15 * * * *` (every 15 minutes)
   - Status: Active

---

## Step 5: Post-Deployment

### Update README

Add the production URL to your README:

```bash
echo -e "\n## Live Site\n\n🌐 **https://primusinsights.com**\n" >> README.md
git add README.md
git commit -m "docs: add production URL"
git push
```

### Monitor Logs

```bash
# Stream production logs
vercel logs --prod --follow

# Or check in Vercel Dashboard → Deployments → View Logs
```

### Set Up Monitoring

Add to your Vercel project:
- **Alerts**: Enable deployment notifications (Slack/Email)
- **Analytics**: Enable Vercel Analytics for traffic insights
- **Speed Insights**: Track Core Web Vitals

---

## Troubleshooting

### Issue: "Module not found: '@/src/lib/kv'"

**Fix:** Ensure `tsconfig.json` has path aliases:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  }
}
```

Then rebuild: `vercel --prod --force`

---

### Issue: "Unauthorized" on cron endpoint

**Fix:** Check env var is set:

```bash
vercel env ls
# Look for PRIMUS_INTERNAL_TOKEN in production

# If missing, add it:
vercel env add PRIMUS_INTERNAL_TOKEN production
```

---

### Issue: ClickHouse connection errors

**Expected behavior:** The app will gracefully fall back to SAMPLE data and log:

```
ClickHouse query failed, using SAMPLE data: Error: CLICKHOUSE_URL missing
```

**To fix:** Set ClickHouse env vars (see Step 2).

---

### Issue: KV cache errors

**Expected behavior:** Local in-memory fallback is used.

**To fix:** Provision Vercel KV in dashboard and set env vars.

---

## Next Steps

### Phase 2: Real Data

1. **Provision ClickHouse Cloud** or self-host
2. Create tables (see `docs/CLICKHOUSE_SCHEMA.md`)
3. Set up Helius webhook ingestion
4. Set ClickHouse env vars
5. Redeploy: `vercel --prod`

### Phase 3: Billing

1. Create Stripe products + prices
2. Set Stripe env vars
3. Implement checkout pages (see `src/lib/stripe.ts`)
4. Add user auth (NextAuth/Clerk)

### Phase 4: Scaling

1. Add rate limiting (Upstash)
2. Implement API keys per user
3. Add usage metering
4. Enable Vercel Edge caching

---

## Quick Reference

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/` | GET | None | Homepage with pricing |
| `/wallets` | GET | None | Whale rankings UI |
| `/analytics` | GET | None | Analytics placeholder |
| `/api/wallets/active` | GET | None | Ranked wallet data JSON |
| `/api/wallets/narrative` | POST | None | AI narrative generation |
| `/api/cron/score` | GET | Bearer token | Scoring recompute (internal) |

---

**Ready to deploy?** Run the commands above and you'll have Primus Insights live at **primusinsights.com** in minutes! 🚀

© 2025 Primus Systems
# deploy ping 2025-10-16T16:16:20-07:00
