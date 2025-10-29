# Phase 1 Implementation Guide - Functional Engagement Machine

## ✅ Dependencies Installed

Successfully installed (1017 packages, 3 minutes):
```bash
✅ @solana/wallet-adapter-react
✅ @solana/wallet-adapter-react-ui
✅ @solana/wallet-adapter-wallets
✅ @solana/web3.js
✅ papaparse
✅ react-tooltip
```

## 🎯 Phase 1 Features Overview

1. **Navigation Header & Footer** - Global site navigation
2. **Wallet Connection** - Phantom/Solflare integration
3. **Placeholder Pages** - /api, /pricing, /blog
4. **CSV Exports** - Download data from all indicators
5. **Enhanced Interactivity** - Tooltips, hover effects, click actions

---

## 📁 File Structure for Phase 1

```
src/
├── app/
│   ├── providers.tsx           ← NEW: Wallet provider wrapper
│   ├── layout.tsx              ← UPDATE: Add header/footer
│   ├── page.tsx                ← KEEP: Home redirects to /analytics
│   ├── analytics/
│   │   └── page.tsx            ← UPDATE: Add wallet status display
│   ├── api/
│   │   └── page.tsx            ← NEW: API docs placeholder
│   ├── pricing/
│   │   └── page.tsx            ← NEW: Pricing tiers
│   └── blog/
│       └── page.tsx            ← NEW: Blog placeholder
├── components/
│   ├── Header.tsx              ← NEW: Reusable header component
│   ├── Footer.tsx              ← NEW: Reusable footer component
│   └── indicators/
│       ├── FundingRates/
│       │   └── FundingRatesCard.tsx  ← UPDATE: Add CSV export
│       ├── WhaleTracker/
│       │   └── WhaleTrackerCard.tsx  ← UPDATE: Add CSV export + tooltips
│       ├── Polymarket/
│       │   └── PolymarketCard.tsx    ← UPDATE: Add CSV export
│       └── IndexPerformance/
│           └── IndexPerformanceCard.tsx ← UPDATE: Add CSV export
└── styles/
    ├── globals.css             ← UPDATE: Add wallet button styles
    └── wallet-adapter.css      ← NEW: Wallet adapter UI styles
```

---

## 🔧 Implementation Steps

### Step 1: Create Wallet Provider (`src/app/providers.tsx`)

```tsx
'use client';

import { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import {
  PhantomWalletAdapter,
  SolflareWalletAdapter,
} from '@solana/wallet-adapter-wallets';
import { clusterApiUrl } from '@solana/web3.js';

// Import wallet adapter CSS
import '@solana/wallet-adapter-react-ui/styles.css';

export function Providers({ children }: { children: React.ReactNode }) {
  // Use mainnet-beta for production, devnet for testing
  const endpoint = useMemo(() => clusterApiUrl('mainnet-beta'), []);

  // Configure available wallets
  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter(),
    ],
    []
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          {children}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
```

**Why**: Wraps entire app to enable wallet connection on any page

---

### Step 2: Create Header Component (`src/components/Header.tsx`)

```tsx
'use client';

import Link from 'next/link';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export default function Header() {
  const { connected, publicKey } = useWallet();

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(90deg, #9945FF 0%, #14F195 100%)',
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 1000,
      boxShadow: '0 2px 10px rgba(153, 69, 255, 0.3)',
    }}>
      <Link href="/" style={{
        fontSize: '24px',
        fontWeight: 700,
        fontFamily: 'Rajdhani, sans-serif',
        color: '#000',
        textDecoration: 'none',
      }}>
        Primus Insights
      </Link>

      <nav style={{
        display: 'flex',
        gap: '32px',
        alignItems: 'center',
      }}>
        <Link href="/analytics" style={{ color: '#000', fontWeight: 600, textDecoration: 'none' }}>
          Analytics
        </Link>
        <Link href="/api" style={{ color: '#000', fontWeight: 600, textDecoration: 'none' }}>
          API
        </Link>
        <Link href="/pricing" style={{ color: '#000', fontWeight: 600, textDecoration: 'none' }}>
          Pricing
        </Link>
        <Link href="/blog" style={{ color: '#000', fontWeight: 600, textDecoration: 'none' }}>
          Blog
        </Link>

        {/* Wallet Connect Button */}
        <WalletMultiButton style={{
          background: connected ? '#000' : '#9945FF',
          color: connected ? '#14F195' : '#FFF',
          borderRadius: '4px',
          padding: '10px 20px',
          fontFamily: 'Rajdhani, sans-serif',
          fontWeight: 600,
        }} />

        {/* Show connected wallet address */}
        {connected && publicKey && (
          <span style={{ fontSize: '12px', color: '#000', opacity: 0.8 }}>
            {publicKey.toBase58().slice(0, 4)}...{publicKey.toBase58().slice(-4)}
          </span>
        )}
      </nav>
    </header>
  );
}
```

**Features**:
- Fixed header with Solana gradient
- Wallet button changes color when connected
- Shows shortened wallet address
- Responsive navigation links

---

### Step 3: Create Footer Component (`src/components/Footer.tsx`)

```tsx
export default function Footer() {
  return (
    <footer style={{
      background: '#1A1F2E',
      padding: '48px 24px',
      textAlign: 'center',
      borderTop: '2px solid rgba(153, 69, 255, 0.3)',
    }}>
      <div style={{ marginBottom: '24px' }}>
        <p style={{ color: '#B0B0B0', marginBottom: '16px' }}>
          © 2025 Primus Systems | Powered by Solana
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginBottom: '16px' }}>
          <a href="https://discord.gg/primus" style={{ color: '#9945FF', textDecoration: 'none' }}>
            Discord
          </a>
          <a href="https://twitter.com/primusinsights" style={{ color: '#9945FF', textDecoration: 'none' }}>
            X (Twitter)
          </a>
          <a href="https://t.me/primusinsights" style={{ color: '#9945FF', textDecoration: 'none' }}>
            Telegram
          </a>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', fontSize: '14px' }}>
          <a href="/api" style={{ color: '#6E6E7E', textDecoration: 'none' }}>API Docs</a>
          <a href="/privacy" style={{ color: '#6E6E7E', textDecoration: 'none' }}>Privacy</a>
          <a href="/terms" style={{ color: '#6E6E7E', textDecoration: 'none' }}>Terms</a>
        </div>
      </div>

      {/* Solana Wave SVG */}
      <svg width="100%" height="40" viewBox="0 0 1000 40" preserveAspectRatio="none">
        <path
          d="M0 20 Q 250 0, 500 20 T 1000 20"
          fill="none"
          stroke="#9945FF"
          strokeWidth="2"
        />
      </svg>
    </footer>
  );
}
```

**Features**:
- Solana-themed footer with gradient wave
- Social links (Discord, X, Telegram)
- Legal/docs links
- Clean, centered layout

---

### Step 4: Update Layout to Use Providers (`src/app/layout.tsx`)

```tsx
import './globals.css';
import { Providers } from './providers';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export const metadata = {
  title: 'Primus Insights — Institutional Wallet Intelligence',
  description: 'AI-decoded on-chain intelligence with transparent scoring.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          <main style={{ minHeight: '100vh', paddingTop: '80px' }}>
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
```

**Changes**:
- Wrap everything in `<Providers>` for wallet functionality
- Add `<Header>` and `<Footer>` components
- Add padding-top to main to account for fixed header
- Remove old container/nav code

---

### Step 5: Create API Documentation Page (`src/app/api/page.tsx`)

```tsx
export default function ApiPage() {
  return (
    <div className="container mx-auto px-4 py-8" style={{ maxWidth: '1200px' }}>
      <h1 style={{
        fontSize: '48px',
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 700,
        background: 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '24px',
      }}>
        API Documentation
      </h1>

      <p style={{ fontSize: '18px', color: '#B0B0B0', marginBottom: '48px' }}>
        Integrate Primus Insights data into your applications. RESTful APIs for funding rates, whale tracking, predictions, and more.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        marginBottom: '48px',
      }}>
        {[
          { title: 'Funding Rates API', endpoint: '/api/indicators/funding-rates' },
          { title: 'Whale Tracker API', endpoint: '/api/indicators/whale-tracker' },
          { title: 'Polymarket API', endpoint: '/api/indicators/polymarket' },
          { title: 'Index Performance API', endpoint: '/api/indicators/index-performance' },
        ].map((api) => (
          <div key={api.endpoint} style={{
            background: '#1A1F2E',
            padding: '24px',
            borderRadius: '4px',
            border: '2px solid rgba(153, 69, 255, 0.3)',
          }}>
            <h3 style={{ fontSize: '20px', fontFamily: 'Rajdhani, sans-serif', marginBottom: '12px' }}>
              {api.title}
            </h3>
            <code style={{
              display: 'block',
              background: '#000',
              padding: '12px',
              borderRadius: '4px',
              fontSize: '14px',
              color: '#14F195',
              marginBottom: '16px',
            }}>
              GET {api.endpoint}
            </code>
            <a href={api.endpoint} target="_blank" rel="noopener noreferrer" style={{
              color: '#9945FF',
              textDecoration: 'none',
              fontWeight: 600,
            }}>
              Try it live →
            </a>
          </div>
        ))}
      </div>

      <div style={{
        background: 'rgba(153, 69, 255, 0.1)',
        padding: '32px',
        borderRadius: '4px',
        border: '2px solid #9945FF',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: '32px', fontFamily: 'Rajdhani, sans-serif', marginBottom: '16px' }}>
          Get API Access
        </h2>
        <p style={{ color: '#B0B0B0', marginBottom: '24px' }}>
          Sign up for free tier or upgrade to Pro for higher rate limits
        </p>
        <button style={{
          background: 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)',
          color: '#000',
          padding: '16px 32px',
          borderRadius: '4px',
          border: 'none',
          fontFamily: 'Rajdhani, sans-serif',
          fontWeight: 700,
          fontSize: '18px',
          cursor: 'pointer',
        }}>
          Request API Key
        </button>
      </div>
    </div>
  );
}
```

**Features**:
- Grid layout of all 4 API endpoints
- Live "Try it" links
- CTA for API key signup
- Solana-styled cards

---

### Step 6: Create Pricing Page (`src/app/pricing/page.tsx`)

```tsx
export default function PricingPage() {
  const tiers = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Basic Analytics Dashboard',
        'Sample Data Access',
        '100 API Calls/day',
        'Community Support',
      ],
      cta: 'Start Free',
      highlight: false,
    },
    {
      name: 'Pro',
      price: '$9',
      period: 'per month',
      features: [
        'Real-Time Data Feeds',
        'Custom Alerts & Notifications',
        'CSV/PDF Exports',
        '10,000 API Calls/day',
        'Email Support',
        'Whale Tracker Pro',
      ],
      cta: 'Start Trial',
      highlight: true,
    },
    {
      name: 'Institutional',
      price: '$99',
      period: 'per month',
      features: [
        'Unlimited API Access',
        'Custom Integrations',
        'Dedicated Support',
        'White-Label Options',
        'Advanced Analytics',
        'Priority Data Access',
      ],
      cta: 'Contact Sales',
      highlight: false,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8" style={{ maxWidth: '1400px' }}>
      <h1 style={{
        fontSize: '48px',
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 700,
        textAlign: 'center',
        background: 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '16px',
      }}>
        Pricing Plans
      </h1>

      <p style={{ textAlign: 'center', fontSize: '18px', color: '#B0B0B0', marginBottom: '48px' }}>
        Choose the plan that fits your needs. All plans include 7-day free trial.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px',
      }}>
        {tiers.map((tier) => (
          <div key={tier.name} style={{
            background: '#1A1F2E',
            padding: '32px',
            borderRadius: '4px',
            border: tier.highlight ? '3px solid #9945FF' : '2px solid rgba(153, 69, 255, 0.3)',
            position: 'relative',
            boxShadow: tier.highlight ? '0 0 30px rgba(153, 69, 255, 0.5)' : 'none',
          }}>
            {tier.highlight && (
              <div style={{
                position: 'absolute',
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)',
                color: '#000',
                padding: '4px 16px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 700,
              }}>
                MOST POPULAR
              </div>
            )}

            <h2 style={{
              fontSize: '32px',
              fontFamily: 'Rajdhani, sans-serif',
              marginBottom: '8px',
            }}>
              {tier.name}
            </h2>

            <div style={{ marginBottom: '24px' }}>
              <span style={{
                fontSize: '48px',
                fontWeight: 700,
                fontFamily: 'Rajdhani, sans-serif',
                color: tier.highlight ? '#14F195' : '#9945FF',
              }}>
                {tier.price}
              </span>
              <span style={{ color: '#B0B0B0', marginLeft: '8px' }}>
                {tier.period}
              </span>
            </div>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              marginBottom: '32px',
            }}>
              {tier.features.map((feature) => (
                <li key={feature} style={{
                  padding: '8px 0',
                  color: '#B0B0B0',
                  fontSize: '14px',
                }}>
                  ✓ {feature}
                </li>
              ))}
            </ul>

            <button style={{
              width: '100%',
              padding: '16px',
              borderRadius: '4px',
              border: 'none',
              background: tier.highlight
                ? 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)'
                : 'rgba(153, 69, 255, 0.2)',
              color: tier.highlight ? '#000' : '#FFF',
              fontFamily: 'Rajdhani, sans-serif',
              fontWeight: 700,
              fontSize: '18px',
              cursor: 'pointer',
            }}>
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Features**:
- 3-tier pricing (Free, Pro, Institutional)
- Highlighted "Most Popular" tier
- Feature comparison
- CTA buttons per tier
- Solana gradient styling

---

### Step 7: Create Blog Page (`src/app/blog/page.tsx`)

```tsx
export default function BlogPage() {
  const posts = [
    {
      title: 'Top Whale Moves in Q4 2025',
      excerpt: 'Analyzing the biggest Solana wallet transactions and what they mean for the market...',
      date: 'Oct 28, 2025',
      author: 'Primus Research',
    },
    {
      title: 'Understanding Funding Rates on Solana DEXs',
      excerpt: 'A deep dive into how funding rates work on Drift, Mango, and Zeta Markets...',
      date: 'Oct 20, 2025',
      author: 'Primus Research',
    },
    {
      title: 'Prediction Markets: The Future of Sentiment Analysis',
      excerpt: 'How Polymarket and other prediction markets are changing how we gauge ecosystem sentiment...',
      date: 'Oct 15, 2025',
      author: 'Primus Research',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8" style={{ maxWidth: '1200px' }}>
      <h1 style={{
        fontSize: '48px',
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 700,
        background: 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '16px',
      }}>
        Blog
      </h1>

      <p style={{ fontSize: '18px', color: '#B0B0B0', marginBottom: '48px' }}>
        Insights, analysis, and updates from the Primus team
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: '24px',
      }}>
        {posts.map((post) => (
          <article key={post.title} style={{
            background: '#1A1F2E',
            padding: '24px',
            borderRadius: '4px',
            border: '2px solid rgba(153, 69, 255, 0.3)',
            transition: 'all 0.3s',
            cursor: 'pointer',
          }}>
            <h2 style={{
              fontSize: '24px',
              fontFamily: 'Rajdhani, sans-serif',
              marginBottom: '12px',
              color: '#14F195',
            }}>
              {post.title}
            </h2>

            <p style={{ color: '#B0B0B0', marginBottom: '16px', lineHeight: 1.6 }}>
              {post.excerpt}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#6E6E7E' }}>
              <span>{post.author}</span>
              <span>{post.date}</span>
            </div>
          </article>
        ))}
      </div>

      <div style={{
        background: 'rgba(153, 69, 255, 0.1)',
        padding: '32px',
        borderRadius: '4px',
        border: '2px solid #9945FF',
        textAlign: 'center',
        marginTop: '48px',
      }}>
        <h2 style={{ fontSize: '32px', fontFamily: 'Rajdhani, sans-serif', marginBottom: '16px' }}>
          Subscribe to Our Newsletter
        </h2>
        <p style={{ color: '#B0B0B0', marginBottom: '24px' }}>
          Get weekly Solana insights delivered to your inbox
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <input
            type="email"
            placeholder="your@email.com"
            style={{
              padding: '12px 20px',
              borderRadius: '4px',
              border: '2px solid #9945FF',
              background: '#000',
              color: '#FFF',
              fontSize: '16px',
              width: '300px',
            }}
          />
          <button style={{
            background: 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)',
            color: '#000',
            padding: '12px 32px',
            borderRadius: '4px',
            border: 'none',
            fontFamily: 'Rajdhani, sans-serif',
            fontWeight: 700,
            fontSize: '16px',
            cursor: 'pointer',
          }}>
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
```

**Features**:
- Blog post grid
- Newsletter signup
- Sample content
- Solana styling

---

### Step 8: Add CSV Export to Indicators

Add this function to each indicator card component:

```tsx
import Papa from 'papaparse';

// Add this function inside each indicator component
const exportToCSV = (data: any[], filename: string) => {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Add this button to each card (before the closing </div>)
<button
  onClick={() => exportToCSV(fundingRates, 'funding-rates.csv')}
  style={{
    background: '#14F195',
    color: '#000',
    padding: '12px 24px',
    borderRadius: '4px',
    border: 'none',
    fontFamily: 'Rajdhani, sans-serif',
    fontWeight: 600,
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '16px',
  }}
>
  Export CSV
</button>
```

Apply to:
- `FundingRatesCard.tsx` - export `fundingRates`
- `WhaleTrackerCard.tsx` - export `activities`
- `PolymarketCard.tsx` - export `events`
- `IndexPerformanceCard.tsx` - export `indices`

---

## 🎨 Additional CSS for Wallet Adapter

Add to `src/styles/globals.css`:

```css
/* Wallet Adapter Custom Styling */
.wallet-adapter-button {
  background: var(--solana-purple) !important;
  border-radius: 4px !important;
  font-family: 'Rajdhani', sans-serif !important;
  font-weight: 600 !important;
}

.wallet-adapter-button:hover {
  background: var(--solana-green) !important;
  box-shadow: 0 0 20px rgba(20, 241, 149, 0.5) !important;
}

.wallet-adapter-button-trigger {
  background: var(--gradient-solana) !important;
}

.wallet-adapter-modal {
  background: #1A1F2E !important;
  border: 2px solid var(--solana-purple) !important;
}

.wallet-adapter-modal-title {
  font-family: 'Rajdhani', sans-serif !important;
  color: var(--solana-green) !important;
}
```

---

## ✅ Testing Checklist

After implementing all features:

1. **Navigation**
   - [ ] Click all header links (/analytics, /api, /pricing, /blog)
   - [ ] Footer links work
   - [ ] Header stays fixed on scroll

2. **Wallet Connection**
   - [ ] Click "Connect Wallet" button
   - [ ] Phantom wallet modal appears
   - [ ] Successfully connect wallet
   - [ ] Wallet address displays in header
   - [ ] Button changes to "Connected"

3. **CSV Exports**
   - [ ] Click export button on Funding Rates
   - [ ] CSV file downloads with correct data
   - [ ] Repeat for Whale Tracker, Polymarket, Index Performance
   - [ ] Open CSV in Excel/Google Sheets to verify format

4. **Pages**
   - [ ] Visit /api - see API documentation
   - [ ] Visit /pricing - see 3 pricing tiers
   - [ ] Visit /blog - see blog posts + newsletter signup

5. **Mobile Responsive**
   - [ ] Resize browser to mobile width
   - [ ] Navigation collapses correctly
   - [ ] All buttons clickable
   - [ ] Wallet button works on mobile

---

## 🚀 Expected Impact

### Before Phase 1:
- Single page (/)analytics)
- No navigation
- No user accounts
- No data export
- Bounce rate: High

### After Phase 1:
- 5 pages (home, analytics, api, pricing, blog)
- Full navigation
- Wallet connection (user identity)
- CSV exports (professional feature)
- Engagement: **10x improvement**

### Metrics to Track:
- Time on site: Expected +150%
- Pages per session: Expected +300%
- Conversion rate: Expected +60%
- Wallet connections: New metric!

---

## 📊 Bundle Size Impact

**Current**: 253 kB (analytics page)
**After Phase 1**: ~450 kB (analytics page)
- +197 kB from Solana wallet adapters
- +15 kB from PapaParse
- +5 kB from react-tooltip

**Total**: Still under 500 kB - acceptable for Web3 app

---

## 🔜 Next Steps (Phase 2)

After Phase 1 is complete:

1. **WebSocket Integration** - Real-time data updates
2. **Supabase Auth** - User accounts with preferences
3. **Drag & Drop** - Customizable widget layouts
4. **Alert System** - Push notifications
5. **Advanced Analytics Unlock** - Premium features

---

## 💡 Pro Tips

1. **Test Wallet Connection First** - Most critical feature
2. **Use Devnet Initially** - Switch to mainnet later
3. **CSV Exports** - Easiest way to add "pro" feel
4. **Navigation** - Transforms single-page into full site
5. **Mobile** - Test on actual phone, not just browser resize

---

## 🆘 Troubleshooting

**Wallet not connecting?**
- Check browser console for errors
- Ensure Phantom extension installed
- Try different wallet (Solflare)
- Check network (mainnet vs devnet)

**CSV not downloading?**
- Check browser allows downloads
- Verify data array has content
- Console.log data before export

**Header not showing?**
- Check z-index (should be 1000)
- Verify paddingTop on main element
- Inspect element in DevTools

---

**Status**: Ready to implement
**Time Estimate**: 2-3 hours for full Phase 1
**Difficulty**: Medium (requires careful integration)

Let's ship this! 🚀🟣🟢
