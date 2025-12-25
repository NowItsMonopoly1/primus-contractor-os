# Phase B Deployment Readiness Checklist

## Status: ✅ READY FOR DEPLOYMENT

---

## Phase A Completion Summary

### Build Status
- ✅ Production build: **PASSING**
- ✅ TypeScript compilation: **CLEAN**
- ✅ Prisma client generation: **SUCCESS**
- ✅ Dev servers running: **STABLE**

### Governance Gates
| Gate | Status | Evidence |
|------|--------|----------|
| Build checks pass? | ✅ **PASS** | `npm run build` completes successfully |
| MCP logging intact? | ✅ **PASS** | `writeJournal()` in change_order_approve.js:24 |
| Human approval enforced? | ✅ **PASS** | Draft-only mode, requires button click |
| No scope automation? | ✅ **PASS** | All approvals require explicit user action |

---

## Infrastructure Prepared

### ✅ Deployment Configuration
- [x] vercel.json created
- [x] .env.example created
- [x] .gitignore configured
- [x] next.config.ts optimized for production

### ✅ Documentation
- [x] README.md (project overview)
- [x] DEPLOYMENT.md (step-by-step guide)
- [x] PHASE_B_READY.md (this file)
- [x] .grok/PROMPT_TEMPLATES.md (AI coding guidelines)

### ✅ Development Tools
- [x] VS Code tasks.json (10 common tasks)
- [x] GitHub Actions CI workflow
- [x] Grok Code prompt templates

---

## Pre-Deployment Checklist

### Database Migration Preparation
- [ ] Create Supabase project
- [ ] Copy DATABASE_URL from Supabase dashboard
- [ ] Update prisma/schema.prisma: provider = "postgresql"
- [ ] Run: `DATABASE_URL="postgresql://..." npx prisma migrate dev --name init_postgres`
- [ ] Verify tables created in Supabase

### Vercel Deployment Preparation
- [ ] Create GitHub repository
- [ ] Push code to main branch
- [ ] Connect repository to Vercel
- [ ] Set environment variables in Vercel dashboard:
  - DATABASE_URL (from Supabase)
  - AUTH_SECRET (generate with `openssl rand -base64 32`)
  - NEXTAUTH_URL (your-app.vercel.app)

### Post-Deployment Verification
- [ ] Visit deployed app
- [ ] Test user registration flow
- [ ] Test company setup
- [ ] Test job setup
- [ ] Test change order draft creation
- [ ] Verify drafts persist in database (check Supabase)

---

## Known Limitations (Phase B)

### MCP Local-Only
- **Issue**: MCP HTTP bridge runs on developer machine
- **Impact**: PDF generation requires local MCP server running
- **Workaround**: Production users can create drafts, but cannot approve/generate PDFs yet
- **Resolution**: Phase D will deploy MCP to cloud

### No Email Automation
- **Issue**: PDFs download to browser only
- **Impact**: No automatic email to GC
- **Workaround**: Users manually attach PDF to email
- **Resolution**: Phase D will add SendGrid integration

### Single Company Per User
- **Issue**: Current data model assumes one company per user
- **Impact**: Contractors with multiple companies must create separate accounts
- **Workaround**: None (acceptable for MVP)
- **Resolution**: Phase D will add multi-company support

---

## Emergency Rollback Plan

### If Deployment Fails

**Step 1: Revert Vercel Deployment**
```bash
# In Vercel Dashboard:
1. Go to Deployments
2. Find previous working deployment
3. Click "Promote to Production"
```

**Step 2: Verify Local Still Works**
```bash
cd C:/Users/Donte/PrimusInsights
npm run dev  # Should still work with SQLite
```

**Step 3: Check MCP Server**
```bash
cd C:/Users/Donte/MCP
node http-bridge.js  # Should still run
curl http://localhost:8080/health  # Should return {"status":"online"}
```

### If Database Migration Fails

**Rollback Strategy:**
```bash
# Supabase has automatic backups
# Dashboard → Database → Backups → Restore

# Or recreate from scratch:
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
npx prisma migrate deploy
```

---

## Production Environment Variables

### Required for Vercel Deployment

```env
# Supabase Connection (Pooling recommended for Prisma)
DATABASE_URL="postgresql://postgres.xxxxx:[PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres"

# Auth Secret (Generate with: openssl rand -base64 32)
AUTH_SECRET="REPLACE_WITH_GENERATED_SECRET"

# Public URL
NEXTAUTH_URL="https://your-app-name.vercel.app"
```

### ⚠️ Security Notes
- **Never commit** .env files to GitHub
- **Never share** AUTH_SECRET publicly
- **Rotate secrets** if accidentally exposed
- Use Vercel's secret management (variables are encrypted)

---

## VS Code Quick Commands

Press `Ctrl+Shift+P` → `Tasks: Run Task`:

1. **Dev: Start All Servers** - Launch Next.js + MCP in parallel
2. **DB: Generate Prisma Client** - After schema changes
3. **DB: Run Migration (Dev)** - Create new migration
4. **DB: Open Prisma Studio** - Visual database browser
5. **Build: Production Build** - Test before deploy
6. **Deploy: Push to GitHub** - Triggers auto-deploy on Vercel
7. **MCP: View Journal Logs** - Tail MCP audit logs

---

## Deployment Workflow

### Standard Deploy Process

```bash
# 1. Make changes locally
npm run dev  # Test in development

# 2. Test production build
npm run build

# 3. Commit and push
git add .
git commit -m "feat: add new feature"
git push origin main

# 4. Vercel auto-deploys
# Wait 2-3 minutes for deployment
# Check deployment logs at vercel.com

# 5. Verify in production
# Visit https://your-app.vercel.app
# Test critical flows
```

### Hotfix Process

```bash
# 1. Create hotfix branch
git checkout -b hotfix/critical-bug

# 2. Fix bug
# Make minimal changes

# 3. Test locally
npm run build

# 4. Deploy directly to production
git checkout main
git merge hotfix/critical-bug
git push origin main

# 5. Vercel auto-deploys
# Monitor deployment closely
```

---

## Phase B Success Criteria

Deployment is successful when:

- ✅ App loads on public Vercel URL
- ✅ User can register account
- ✅ User can create company
- ✅ User can create job
- ✅ User can generate change order draft
- ✅ Draft persists in Supabase database
- ✅ No errors in Vercel deployment logs
- ✅ No errors in browser console

**Note**: PDF generation will NOT work in production until Phase D (cloud MCP deployment).  
This is **expected behavior** for Phase B.

---

## Next Steps After Phase B

Once deployment is verified:

### Phase C: Business Enablement
1. Create sales demo environment
2. Build pilot onboarding checklist
3. Add pricing UI to app
4. Create Terms of Use + Risk disclaimer
5. Update branding to "Primus Contractor Services"

### Phase D: Expansion
1. Deploy MCP to cloud (AWS Lambda or Railway)
2. Add SendGrid email integration
3. Implement AI Daily Logs generator
4. Build Scope Builder (automated SOW)
5. Add material pricing upcharges
6. Create admin dashboard

---

## Support Contacts

- **Technical Issues**: Check DEPLOYMENT.md troubleshooting section
- **GitHub Repository**: https://github.com/your-username/primus-contractor-os
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Supabase Dashboard**: https://supabase.com/dashboard

---

**Phase B Deployment Status: READY TO PROCEED** 🚀
