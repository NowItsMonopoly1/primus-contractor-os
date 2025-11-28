'use client';

import Link from 'next/link';
import { ArrowRight, BarChart3, ShieldCheck, Zap, TrendingDown } from 'lucide-react';
import MarketTable from '@/src/components/landing/MarketTable';

// --- SUB-COMPONENTS ---

// 1. The Scrolling Ticker
const Ticker = () => {
  const items = [
    { s: 'SOL', p: '185.42', c: '+4.2%' },
    { s: 'BTC', p: '94,210', c: '+1.1%' },
    { s: 'ETH', p: '3,410', c: '-0.4%' },
    { s: 'JUP', p: '1.12', c: '+12%' },
    { s: 'BONK', p: '0.000041', c: '-5%' },
    { s: 'PYTH', p: '0.42', c: '+2%' },
    { s: 'WIF', p: '3.10', c: '+8%' },
  ];

  return (
    <div className="w-full bg-[#0B0E11] border-b border-[#2D333B] overflow-hidden h-8 flex items-center">
      <div className="animate-ticker flex whitespace-nowrap gap-8">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex gap-2 font-mono text-xs items-center">
            <span className="text-[#8B949E] font-bold">{item.s}</span>
            <span className="text-white">{item.p}</span>
            <span className={item.c.includes('+') ? 'text-[#00E396]' : 'text-[#FF4560]'}>{item.c}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN PAGE ---

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-dark)] flex flex-col font-sans">

      {/* 1. TOP TICKER */}
      <Ticker />

      {/* 2. NAVBAR */}
      <nav className="border-b border-[#2D333B] bg-[#0D1117]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[var(--brand-primus)] rounded-sm"></div>
            <span className="font-bold text-lg tracking-tight text-white">PRIMUS<span className="text-[var(--text-muted)]">INSIGHTS</span></span>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-[var(--text-muted)]">
            <Link href="/research" className="hover:text-white transition">Research</Link>
            <Link href="/pricing" className="hover:text-white transition">Pricing</Link>
            <Link href="/dashboards" className="hover:text-white transition">Dashboards</Link>
          </div>
          <div className="flex gap-3">
             <Link href="/entities" className="px-4 py-2 text-sm text-white font-medium hover:text-[var(--brand-primus)]">Entities</Link>
             <Link href="/pro" className="px-4 py-2 bg-[var(--brand-primus)] text-black text-sm font-bold rounded-sm hover:bg-[#4CE4FF] transition">
               LAUNCH APP
             </Link>
          </div>
        </div>
      </nav>

      {/* 3. HERO SECTION */}
      <main className="flex-1 relative">
        {/* Financial Grid Background */}
        <div className="absolute inset-0 financial-grid pointer-events-none opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 pt-16 pb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Column: Value Prop */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-dim)] bg-[#161B22] text-xs font-mono text-[var(--text-muted)]">
                <span className="w-2 h-2 rounded-full bg-[var(--brand-primus)]"></span>
                V2.4 LIVE: SOLANA WHALE TRACKING ENABLED
              </div>

              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                The Financial <br />
                Terminal for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--brand-primus)] to-blue-600">
                  Solana Alpha
                </span>
              </h1>

              <p className="text-lg text-[var(--text-muted)] max-w-lg leading-relaxed">
                Aggregated P&L, liquidation heatmaps, and whale intelligence in one institutional-grade interface.
                Stop using 5 different tools to track one ecosystem.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/pro" className="px-8 py-3.5 bg-white text-black font-bold rounded-sm hover:bg-gray-100 transition flex items-center gap-2">
                  START FREE TRIAL <ArrowRight size={16} />
                </Link>
                <Link href="/research" className="px-8 py-3.5 border border-[var(--border-dim)] bg-[#161B22] text-white font-medium rounded-sm hover:border-[var(--brand-primus)] transition">
                  VIEW LIVE DEMO
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-4 text-xs text-[var(--text-muted)] font-mono">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-green-500" /> SOC2 COMPLIANT
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={14} className="text-yellow-500" /> &lt; 50MS LATENCY
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 size={14} className="text-[var(--brand-primus)]" /> INSTITUTIONAL DATA
                </div>
              </div>
            </div>

            {/* Right Column: The "Token Terminal" Style Table (The Hook) */}
            <div className="relative">
               {/* Glow Effect behind table */}
               <div className="absolute inset-0 bg-[var(--brand-primus)] blur-[100px] opacity-10 pointer-events-none"></div>

               <MarketTable />

               {/* Floating "Alpha" Card */}
               <div className="absolute -bottom-6 -right-6 bg-[#161B22] border border-[var(--border-dim)] p-4 rounded shadow-xl hidden md:block animate-pulse">
                 <div className="flex items-center gap-3 mb-2">
                   <div className="bg-red-500/10 p-1.5 rounded text-red-500">
                     <TrendingDown size={16} />
                   </div>
                   <div>
                     <div className="text-[10px] text-[var(--text-muted)] uppercase font-bold">Risk Alert</div>
                     <div className="text-xs text-white font-bold">High Liq Cascade</div>
                   </div>
                 </div>
                 <div className="text-xs font-mono text-[var(--text-muted)]">
                   $211M Shorts at $172.50
                 </div>
               </div>
            </div>

          </div>
        </div>
      </main>

      {/* 4. SOCIAL PROOF / METRICS */}
      <section className="border-t border-[var(--border-dim)] bg-[#0B0E11]">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white font-mono mb-1">$42B+</div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest">Volume Tracked</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white font-mono mb-1">1.2M+</div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest">Labeled Entities</div>
            </div>
             <div>
              <div className="text-3xl font-bold text-white font-mono mb-1">50ms</div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest">Data Latency</div>
            </div>
             <div>
              <div className="text-3xl font-bold text-white font-mono mb-1">487</div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest">Pro Traders</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
