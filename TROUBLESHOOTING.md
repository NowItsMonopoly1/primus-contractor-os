# Troubleshooting: Blank White Screen on Production

## 🔍 Issue

Production deployment showing blank white screen at https://primusinsights.com

## ✅ Current Status

- **Latest Commit**: `a73d086` - Added status page
- **Build Status**: PASSING locally
- **Bundle Size**: 254 kB (analytics page)
- **Vercel Deployment**: Should auto-deploy from main branch

## 🩺 Diagnostic Steps

### 1. Check Status Page

Visit: **https://primusinsights.com/status**

If you see the status page, the deployment is working and the issue is page-specific.

### 2. Check Browser Console

1. Open https://primusinsights.com
2. Press F12 to open DevTools
3. Go to Console tab
4. Look for JavaScript errors (red text)

**Common errors to look for:**
- Module not found errors
- React hydration errors
- Network request failures

### 3. Check Vercel Deployment Logs

1. Go to https://vercel.com/dashboard
2. Find the PrimusInsights project
3. Click on latest deployment
4. Check "Build Logs" and "Function Logs"

Look for:
- Build failures
- Module resolution errors
- Runtime errors

### 4. Try Different Pages

Test these URLs:
- https://primusinsights.com/status (NEW - should work)
- https://primusinsights.com/analytics (Main dashboard)
- https://primusinsights.com/wallets (Wallet rankings)
- https://primusinsights.com/pricing (Pricing page)

## 🔧 Common Fixes

### Fix 1: Clear Browser Cache

**Chrome/Edge:**
1. Press Ctrl + Shift + Delete
2. Select "Cached images and files"
3. Click "Clear data"
4. Refresh page (Ctrl + F5)

**Firefox:**
1. Press Ctrl + Shift + Delete
2. Select "Cache"
3. Click "Clear Now"
4. Refresh page (Ctrl + F5)

### Fix 2: Hard Refresh

Try a hard refresh to bypass cache:
- **Windows**: Ctrl + F5 or Ctrl + Shift + R
- **Mac**: Cmd + Shift + R

### Fix 3: Incognito/Private Mode

Try opening in incognito/private browsing mode:
- **Chrome**: Ctrl + Shift + N
- **Firefox**: Ctrl + Shift + P
- **Edge**: Ctrl + Shift + N

If it works in incognito, the issue is browser cache/extensions.

### Fix 4: Redeploy on Vercel

If Vercel deployment failed:

1. Go to Vercel dashboard
2. Find latest deployment
3. Click "..." menu
4. Select "Redeploy"
5. Wait 2-3 minutes for build

### Fix 5: Rollback to Previous Version

If new deployment is broken, rollback:

```bash
# Locally, rollback to previous working commit
git revert HEAD
git push origin main
```

Or in Vercel dashboard:
1. Go to Deployments
2. Find commit `85c70dd` (Solana redesign)
3. Click "..." → "Promote to Production"

## 🐛 Known Issues

### Issue: Framer Motion Breaking SSR

**Symptoms:**
- Blank white screen
- Console error: "Cannot find module './vendor-chunks/framer-motion.js'"

**Cause:**
- Framer Motion not properly bundled in production

**Fix:**
Check if framer-motion is in dependencies (not devDependencies):

```json
{
  "dependencies": {
    "framer-motion": "^11.16.0"  // ✅ Should be here
  }
}
```

If missing, add it:
```bash
npm install framer-motion
git add package.json package-lock.json
git commit -m "fix: ensure framer-motion in dependencies"
git push origin main
```

### Issue: React Hydration Mismatch

**Symptoms:**
- Blank screen or flash of content
- Console warning about hydration

**Cause:**
- Server-rendered HTML doesn't match client-side React

**Fix:**
Ensure all client components use `'use client'` directive.

### Issue: API Route Errors

**Symptoms:**
- Page loads but indicators show errors
- Console shows 500/404 errors

**Cause:**
- API routes not deploying correctly

**Fix:**
Check Vercel function logs for API errors.

## 📊 Expected Production State

### Working Deployment Should Have:

✅ **Pages:**
- `/` - Redirects to `/analytics`
- `/analytics` - Trading indicators dashboard with Solana redesign
- `/wallets` - Wallet rankings (sample data)
- `/pricing` - Pricing tiers
- `/status` - Diagnostic page (NEW)

✅ **APIs:**
- `/api/indicators/funding-rates`
- `/api/indicators/whale-tracker`
- `/api/indicators/polymarket`
- `/api/indicators/index-performance`

✅ **Features:**
- Solana purple-green gradient hero
- Live SOL price ticker (simulated)
- 4 trading indicator cards
- Framer Motion animations
- Auto-refresh every 30-120s

✅ **Styling:**
- Rajdhani font for headings
- Inter font for body
- Deep black background (#000)
- Purple (#9945FF) and green (#14F195) accents

## 🚨 Emergency Rollback

If site is completely broken, rollback to previous working version:

### Option 1: Via Vercel Dashboard
1. Go to https://vercel.com/dashboard
2. Find deployment `e008632` (trading indicators without redesign)
3. Click "Promote to Production"

### Option 2: Via Git
```bash
git revert a73d086 85c70dd
git push origin main
```

This reverts to commit `e008632` which was confirmed working.

## 📞 Getting Help

If none of these fixes work:

1. **Check Vercel Status**: https://vercel-status.com
2. **Check GitHub Status**: https://githubstatus.com
3. **Share Details**:
   - Browser and version
   - Screenshot of console errors
   - Vercel deployment URL
   - Build logs from Vercel

## 🎯 Next Steps After Fix

Once the site is working:

1. Verify all pages load correctly
2. Test all 4 trading indicators
3. Check mobile responsiveness
4. Verify animations are smooth
5. Test API endpoints

## 📝 Notes

- Current production deployment: `a73d086`
- Previous working deployment: `85c70dd` (Solana redesign)
- Previous stable deployment: `e008632` (indicators only)

---

**Last Updated**: October 29, 2025
**Status**: Awaiting Vercel deployment (~2-3 minutes)
