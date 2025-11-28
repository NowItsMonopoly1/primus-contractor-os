# PRIMUS INSIGHTS: MASTER VISUAL ARCHITECTURE
**Objective:** Create a Tier-1 Institutional Financial Terminal (Competitors: Arkham, Nansen, Token Terminal).
**Design Philosophy:** "Liquid Intelligence." Dark, deep, data-dense, with fluid interactions. No "Sci-Fi" cheese. Pure financial elegance.

---

## 1. THE "TIER 1" DESIGN SYSTEM

### A. Color Palette (Sophisticated Dark)
Instead of flat blacks, we use "Void Blues" and "Gunmetal Greys" for richness.

- **Backgrounds:**
  - `#020408`: Deepest void (Main Page).
  - `#0B101B`: Secondary void (Cards/Panels).
  - `bg-gradient-to-b from-[#161B26] to-[#0B101B]`: Interactive surfaces.
- **Borders (The Secret Sauce):**
  - We NEVER use solid grey borders.
  - We use **Gradient Borders**: `border-image: linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.02))`
- **Accents (Neon but Controlled):**
  - **Signal Cyan:** `#00F0FF` (Used for "Alpha" / active states).
  - **Risk Red:** `#FF2E50` (Used for "Liquidations" / danger).
  - **Profit Green:** `#00E396` (Used for P&L).
  - **Text Muted:** `#64748B` (Slate-500).

### B. Typography (JetBrains + Inter)
- **Numbers:** `font-mono` (JetBrains Mono). Tracking `-0.02em`. tabular-nums.
- **Headers:** `font-sans` (Inter). Weight `500` (Medium) - never `700` (Bold) unless critical. High-end tools use lighter weights.
- **Labels:** Uppercase, tracking `widest`, text size `10px`, color `#64748B`.

### C. Visual Effects (The Makeover)
1. **Noise Texture:** A subtle film grain overlay on the background (opacity 2%) to remove the "flat digital" look.
2. **Mesh Gradients:** Backgrounds have very subtle, slow-moving radial blobs of deep blue/cyan to create "atmosphere."
3. **Glassmorphism:** `backdrop-filter: blur(12px)` + `bg-black/40` + `border-white/5`.

---

## 2. COMPONENT SPECS (Strict Rules)

### Component: `GlassCard`
- **Structure:** `div` with `relative overflow-hidden rounded-xl border border-white/5 bg-[#0B101B]/50 backdrop-blur-sm`.
- **Inner Glow:** An absolute pseudo-element with a radial gradient at the top center `from-white/5 to-transparent` to simulate overhead lighting.

### Component: `MarketTable` (The centerpiece)
- **Rows:** `h-14` (56px).
- **Hover:** `group-hover:bg-white/[0.02]`.
- **Sparklines:** `recharts` AreaChart.
  - **Gradient:** Fill with vertical gradient opacity 0.4 -> 0.
  - **Stroke:** 1.5px width.
- **Tickers:** Logo (Left) + Ticker (Grey) + Name (White).

### Component: `MetricBadge`
- **Style:** Pill shape. `bg-cyan-500/10 text-cyan-400 border border-cyan-500/20`.
- **Animation:** `animate-pulse-slow` on the border.

---

## 3. PAGE LAYOUTS

### Landing Page (`/`)
- **Hero:** NO IMAGES.
- **Visual:** A massive, full-width `MarketTable` that fades out at the bottom. The "Data" is the hero.
- **Headline:** Centered. "The Terminal for Solana."
- **Background:** `div.noise-overlay` + `div.mesh-gradient`.

### Pro Dashboard (`/pro`)
- **Grid:** 12-column Bento Grid. Gap-4.
- **Density:** High. Font size 12px for data.
- **Headers:** Minimal. No big "Dashboard" titles. Just the data.

---

## 4. CRITICAL IMPLEMENTATION DETAILS
- **Tailwind Config:** Must extend `backgroundImage` for the noise and mesh patterns.
- **Recharts:** Must use `<defs><linearGradient>` for chart fills. Solid fills look cheap.
- **Icons:** `lucide-react` stroke width `1.5px`. 2px is too clumsy.
- **Font Weights:** Inter 400 (regular) and 500 (medium) only. Never use 700 (bold) except for critical CTAs.
- **Spacing:** Tight. Use `gap-4` for grids, `py-2` for table rows, `px-4` for panels.

---

## 5. EXECUTION RULES FOR CLAUDE

1. **Always use `lucide-react` for icons with `strokeWidth={1.5}`.**
2. **Always use `recharts` for data viz with gradient fills.**
3. **Never use `<img>` placeholders; build the UI with CSS/Divs.**
4. **Always verify `globals.css` is imported in `layout.tsx`.**
5. **Strictly adhere to the color palette. No random blues or purples.**
6. **All numbers must use JetBrains Mono font with `tabular-nums`.**
7. **All financial data must use trading colors: green (#00E396) for up, red (#FF2E50) for down.**
8. **Never commit to localhost - always push to Vercel production.**
9. **Add noise texture overlay to all pages for film grain effect.**
10. **Use glassmorphic cards with `backdrop-blur` for all panels.**

---

## 6. CURRENT PROJECT STATE

### Completed Features:
- ✅ ProGate paywall component with FOMO blur effect
- ✅ /pro terminal with Bento Grid layout (5 panels)
- ✅ MarketTable component with sparkline charts
- ✅ Financial grid background
- ✅ Scrolling ticker with live prices
- ✅ Tailwind CSS properly installed and configured
- ✅ Font system (Inter + JetBrains Mono)

### Upgrade in Progress:
- 🔄 High-fidelity "Tier 1" visual treatment
- 🔄 Noise texture overlays
- 🔄 Ambient lighting gradients
- 🔄 Premium glassmorphic card styles
- 🔄 Typography refinement (lighter weights, tighter tracking)

### Next Steps:
- Connect to live Solana data APIs
- Implement Stripe checkout integration
- Create /pricing page
- Add real authentication for Pro tier
- Make tables sortable and interactive
