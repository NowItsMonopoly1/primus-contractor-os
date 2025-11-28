# PRIMUS INSIGHTS: MASTER ARCHITECTURE & CONTEXT
**Project Goal:** Institutional Solana Intelligence Platform (Token Terminal financial rigor + Arkham entity visualization).
**Tech Stack:** Next.js 15 (App Router), Tailwind CSS, Framer Motion, Recharts, Lucide React.
**Current State:** Implementing "Bloomberg/Terminal" aesthetic. Removing all "Neon/Sci-Fi" elements.

---

## 1. DESIGN SYSTEM (Source of Truth)
**Do not deviate from these values.**

### A. Color Palette (CSS Variables)
- **Backgrounds:**
  - `--bg-dark: #0B0E11` (Deepest Void - Main BG)
  - `--bg-panel: #151A21` (Panel BG - Cards/Nav)
  - `--bg-terminal: #0D1117` (Terminal Black - Tables)
- **Borders:**
  - `--border-dim: #2D333B` (Subtle divider)
  - `--border-card: #30363D` (Card border)
- **Typography:**
  - `--text-main: #E6EDF3` (Primary - High Contrast)
  - `--text-muted: #8B949E` (Secondary - Labels/Metadata)
- **Financial Indicators:**
  - `--trade-up: #00E396` (Positive/Up - Finance Green)
  - `--trade-down: #FF4560` (Negative/Down - Finance Red)
  - `--brand-primus: #00D4FF` (Primus Brand/Alpha - Cyan)
  - `--brand-sol: #9945FF` (Solana Brand - Purple)

### B. Typography
- **Primary Font:** `Inter` (UI elements, headers, nav).
- **Data Font:** `JetBrains Mono` (ALL numbers, tickers, tables, prices).
- **Sizing:** Dense. 12px for table data, 14px for body, 24px for headers.

### C. Visual FX
- **No Images:** No abstract backgrounds.
- **Financial Grid:** Subtle CSS grid pattern only.
- **Glass:** `backdrop-blur-md` with `bg-[#0D1117]/80` for Nav and Overlays.

---

## 2. FILE STRUCTURE & CRITICAL FILES

### A. `src/app/layout.tsx` (Root Shell)
Must include:
- `Inter` and `JetBrains_Mono` imports from `next/font/google`.
- Import `../styles/globals.css`.
- `metadata` for SEO.

### B. `src/styles/globals.css` (The Reset)
Must contain exactly:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg-dark: #0B0E11;
  --bg-panel: #151A21;
  --bg-terminal: #0D1117;
  --border-dim: #2D333B;
  --border-card: #30363D;
  --text-main: #E6EDF3;
  --text-muted: #8B949E;
  --trade-up: #00E396;
  --trade-down: #FF4560;
  --brand-primus: #00D4FF;
  --brand-sol: #9945FF;
}

body {
  background-color: var(--bg-dark);
  color: var(--text-main);
  font-family: var(--font-inter), sans-serif;
  overflow-x: hidden;
}

/* The Financial Grid Pattern */
.financial-grid {
  background-size: 40px 40px;
  background-image:
    linear-gradient(to right, rgba(48, 54, 61, 0.15) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(48, 54, 61, 0.15) 1px, transparent 1px);
  -webkit-mask-image: radial-gradient(circle at center, black 60%, transparent 100%);
  mask-image: radial-gradient(circle at center, black 60%, transparent 100%);
}

/* Force Monospace for Numbers */
.font-numeric {
  font-family: var(--font-jetbrains), monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
```

### C. `tailwind.config.ts`
Ensure colors extend matches the palette above exactly.

---

## 3. CORE COMPONENTS (Specs)

### Component: MarketTicker (Top Bar)
- **Location:** Top of page, fixed.
- **Content:** Infinite scroll of SOL, BTC, JUP, PYTH.
- **Style:** 32px height, border-bottom, mono font.

### Component: MarketTable (The Hero Feature)
- **Goal:** Mimic Token Terminal's "Daily Active Users / Revenue" table.
- **Columns:** Asset (Logo+Name), Price, 24h Change, TVL, 24h Revenue, Sparkline (Recharts).
- **Interactivity:** Hover rows `bg-white/5`.

### Component: TerminalChart (Pro Feature)
- **Library:** Recharts (AreaChart).
- **Style:** Minimal axes (hide grid lines), Tooltip custom styled (dark bg, mono font).
- **Gradient:** Fill with `url(#colorGradient)` opacity 0.2 to 0.

---

## 4. PAGE ARCHITECTURE

### Route: `/` (Landing)
- **Ticker:** Top bar.
- **Nav:** Logo (Left), Links (Center), "Launch Terminal" Button (Right).
- **Hero:** Text Left ("The Financial Terminal for Solana"), MarketTable Right (Immediate Value).
- **Metrics Strip:** Total Volume, Entities Labeled, Latency.

### Route: `/pro` (The App)
- **Layout:** Bento Grid (Grid CSS).
- **Panels:**
  - ProtocolRevenue (Table)
  - TvlChart (Graph)
  - AiSignals (List with Confidence Score)
  - LiquidationHeatmap (Risk visualization)
  - WhaleFlows (Live transactions table)
- **Paywall:** ProGate component with glassmorphic backdrop, blur-[2px] on terminal content when `isProMember = false`.

---

## 5. EXECUTION RULES FOR CLAUDE

1. **Always use `lucide-react` for icons.**
2. **Always use `recharts` for data viz.**
3. **Never use `<img>` placeholders; build the UI with CSS/Divs.**
4. **Always verify `globals.css` is imported in `layout.tsx`.**
5. **Strictly adhere to the color palette. No random blues or purples.**
6. **All numbers must use JetBrains Mono font (`font-numeric` class).**
7. **All financial data must use trading colors: green (#00E396) for up, red (#FF4560) for down.**
8. **Never commit to localhost - always push to Vercel production.**

---

## 6. CURRENT PROJECT STATE

### Completed Features:
- ✅ ProGate paywall component with FOMO blur effect
- ✅ /pro terminal with Bento Grid layout (5 panels)
- ✅ MarketTable component with sparkline charts
- ✅ Financial grid background
- ✅ Scrolling ticker with live prices
- ✅ Bloomberg/Terminal color scheme
- ✅ Font system (Inter + JetBrains Mono)

### Known Issues:
- Landing page styling may not be fully consistent with terminal
- Need to verify Tailwind is scanning all component directories

### Next Steps:
- Implement Stripe checkout integration
- Create /pricing page
- Add real authentication for Pro tier
- Connect to live Solana data APIs
