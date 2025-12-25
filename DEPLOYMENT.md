# Deployment Guide - Primus Contractor OS

## Phase B: Cloud Deployment Checklist

### Prerequisites
- GitHub account
- Vercel account (free tier works)
- Supabase account (free tier works)

---

## Step 1: Supabase Database Setup

### 1.1 Create Supabase Project
```bash
1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Name: "primus-contractors"
4. Database Password: [SAVE THIS SECURELY]
5. Region: Choose closest to your users
```

### 1.2 Get Connection String
```bash
1. Go to Project Settings → Database
2. Copy "Connection string" → "Pooling" (recommended for Prisma)
3. Replace [YOUR-PASSWORD] with your database password
4. Save as DATABASE_URL
```

Example:
```
postgresql://postgres.xxxxx:[PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
```

### 1.3 Update Prisma Schema for Postgres
```bash
# Edit prisma/schema.prisma
datasource db {
  provider = "postgresql"  # Change from "sqlite"
  url      = env("DATABASE_URL")
}
```

### 1.4 Run Migration
```bash
cd C:/Users/Donte/PrimusInsights
npx prisma migrate dev --name init_postgres
npx prisma generate
```

---

## Step 2: Vercel Deployment

### 2.1 Connect GitHub Repository
```bash
1. Push code to GitHub:
   git init
   git add .
   git commit -m "feat: initial deployment"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/primus-contractor-os.git
   git push -u origin main

2. Go to https://vercel.com/new
3. Import your GitHub repository
```

### 2.2 Configure Environment Variables
```bash
In Vercel Dashboard → Settings → Environment Variables, add:

DATABASE_URL = [Supabase connection string from Step 1.2]
AUTH_SECRET = [Generate with: openssl rand -base64 32]
NEXTAUTH_URL = https://your-app-name.vercel.app
```

### 2.3 Deploy
```bash
1. Vercel will auto-deploy on git push
2. First deploy: Vercel dashboard → Deploy
3. Wait for build to complete (~2-3 minutes)
```

---

## Step 3: Post-Deployment Verification

### 3.1 Test Authentication
```bash
1. Visit https://your-app.vercel.app/register
2. Create test account
3. Complete company setup
4. Complete job setup
5. Verify redirect to /contractors
```

### 3.2 Test Change Order Flow
```bash
1. Enter field notes in /contractors
2. Click "Generate Change Order Draft"
3. Verify draft appears in list
4. Click draft to open modal
5. Verify line items display correctly
```

### 3.3 Test PDF Generation (Local MCP Required)
```bash
# MCP runs locally for now - no cloud automation yet
1. Start MCP bridge locally:
   cd C:/Users/Donte/MCP
   node http-bridge.js

2. In production app, click "Approve & Generate PDF"
3. Verify PDF downloads
4. Check MCP journal/events.jsonl for approval log
```

---

## Step 4: Database Migration (Production)

### 4.1 Initial Schema Push
```bash
# One-time only - creates tables in Supabase
DATABASE_URL="postgresql://..." npx prisma db push
```

### 4.2 Future Schema Changes
```bash
# After modifying schema.prisma
npx prisma migrate dev --name description_of_change
git add prisma/migrations
git commit -m "db: migration description"
git push  # Auto-deploys to Vercel
```

---

## Governance Gates (Phase A → B)

| Gate | Status | Verification |
|------|--------|--------------|
| ✅ Build passes locally | PASS | `npm run build` completes |
| ✅ MCP logging intact | PASS | `change_order_approve.js` has writeJournal |
| ✅ Human approval enforced | PASS | No auto-approval code exists |
| ✅ No scope automation | PASS | MCP is draft-only |
| 🔲 Production build passes on Vercel | PENDING | First deployment |
| 🔲 Database migrations run clean | PENDING | Prisma migrate in Supabase |
| 🔲 Auth flow works in production | PENDING | Test /register → /contractors |

---

## Rollback Plan

### If Deployment Fails
```bash
1. Revert to previous Vercel deployment:
   Vercel Dashboard → Deployments → [Previous] → Promote to Production

2. If database migration fails:
   # Local SQLite still works
   DATABASE_URL="file:./dev.db" npm run dev
```

### If MCP Integration Breaks
```bash
# MCP runs locally - production app can still:
- Create drafts (via Next.js API)
- Store in Supabase
- Display draft list

# Only PDF generation requires MCP
# This is by design (no cloud automation yet)
```

---

## Known Limitations (Phase B)

1. **MCP Local-Only**: http-bridge.js runs on dev machine
   - PDF generation requires local MCP server
   - Production users cannot approve PDFs yet
   - Phase D will add cloud MCP deployment

2. **No Email Automation**: PDFs download to browser only
   - No GC email submission yet
   - Phase D feature

3. **Single Company Per User**: Current data model allows one company
   - Phase D will add multi-company support

---

## Support & Troubleshooting

### Build Errors
```bash
# Check Vercel deployment logs
vercel logs [deployment-url]

# Common issues:
- Missing environment variables
- Prisma client not generated (add to buildCommand)
- TypeScript errors (run `npm run build` locally first)
```

### Database Connection Errors
```bash
# Verify connection string
npx prisma db pull

# Test connection
DATABASE_URL="postgresql://..." node -e "const { PrismaClient } = require('@prisma/client'); new PrismaClient().$connect().then(() => console.log('Connected!')).catch(e => console.error(e))"
```

### MCP Bridge Errors
```bash
# Check MCP server status
curl http://localhost:8080/health

# Restart MCP
cd C:/Users/Donte/MCP
node http-bridge.js
```

---

## Next Steps (Phase C - Business Enablement)

After successful deployment:
1. Create sales demo environment
2. Build pilot onboarding checklist
3. Add pricing UI to app
4. Create Terms of Use + Risk disclaimer
5. Update branding to "Primus Contractor Services"
