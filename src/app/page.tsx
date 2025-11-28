'use client';

import { ArrowRight, Activity, TrendingUp, Layers, Zap } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface SolPriceData {
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  lastUpdated: string;
}

export default function Home() {
  const [solPrice, setSolPrice] = useState<SolPriceData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSolPrice() {
      try {
        const response = await fetch('/api/indicators/sol-price');
        const data = await response.json();
        setSolPrice(data);
      } catch (error) {
        console.error('Error fetching SOL price:', error);
        // Use fallback data if fetch fails
        setSolPrice({
          price: 185.42,
          change24h: 4.2,
          marketCap: 0,
          volume24h: 0,
          lastUpdated: new Date().toISOString(),
        });
      } finally {
        setLoading(false);
      }
    }

    fetchSolPrice();
    // Refresh price every 60 seconds
    const interval = setInterval(fetchSolPrice, 60000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200 bg-[#020408]">

      {/* GLOBAL PREMIUM FX */}
      <div className="noise-bg" />
      <div className="ambient-light" />

      {/* NAVBAR */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-sm" />
          <span className="font-medium text-lg tracking-tight text-white">PRIMUS</span>
        </div>
        <div className="flex gap-4">
          <Link href="/research" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
            Research
          </Link>
          <Link href="/pricing" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
            Pricing
          </Link>
          <Link href="/pro" className="group relative px-6 py-2 bg-white text-black text-sm font-bold rounded-sm overflow-hidden hover-lift">
            <div className="relative z-10 flex items-center gap-2">
              LAUNCH TERMINAL <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </nav>

      {/* HERO CONTENT */}
      <main className="relative z-10 pt-20 px-4 text-center">

        {/* 1. LIVE STATUS BADGE */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-900/10 text-cyan-400 text-xs font-mono mb-8 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-subtle" />
          SYSTEM LIVE: SOLANA BLOCK 239,102,441
        </div>

        {/* 2. HEADLINE (Elegant, Medium Weight) */}
        <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-white mb-6 leading-[1.1]">
          See the market <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
            before it moves.
          </span>
        </h1>

        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-normal">
          The first institutional-grade terminal for Solana. <br/>
          Whale synthesis, liquidation heatmaps, and P&L attribution in real-time.
        </p>

        {/* 3. THE VISUAL - PREMIUM DASHBOARD MOCKUP */}
        <div className="max-w-6xl mx-auto relative group mb-20">

          {/* Glow behind the dashboard */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000" />

          {/* The Dashboard Mockup */}
          <div className="glass-card hover-lift rounded-xl p-1 md:p-2">
             <div className="bg-[#0B101B] rounded-lg overflow-hidden border border-white/5">

                {/* Mockup Header */}
                <div className="h-10 border-b border-white/5 bg-[#0F1522] flex items-center px-4 gap-4">
                   <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
                   </div>
                   <div className="h-5 w-64 bg-white/5 rounded-sm" />
                </div>

                {/* Mockup Grid */}
                <div className="grid grid-cols-12 gap-px bg-white/5 p-px h-[400px] md:h-[600px]">

                   {/* Left Sidebar */}
                   <div className="col-span-2 bg-[#0B101B] p-4 hidden md:block">
                      <div className="space-y-4">
                         {[1,2,3,4].map(i => (
                            <div key={i} className="h-8 w-full bg-white/5 rounded-sm animate-pulse-subtle" style={{animationDelay: `${i * 0.1}s`}} />
                         ))}
                      </div>
                   </div>

                   {/* Main Chart Area */}
                   <div className="col-span-12 md:col-span-7 bg-[#0B101B] p-6 relative overflow-hidden">
                      {/* Grid Lines */}
                      <div className="absolute inset-0" style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                      }} />

                      <div className="relative z-10">
                         <div className="text-label mb-2">SOL/USD PERPETUAL</div>
                         <div className="text-4xl font-mono-tight text-white mb-4">
                           {loading ? (
                             <span className="animate-pulse-subtle">$---.--</span>
                           ) : solPrice ? (
                             <>
                               ${solPrice.price.toFixed(2)}{' '}
                               <span className={`text-lg ${solPrice.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                 {solPrice.change24h >= 0 ? '+' : ''}{solPrice.change24h.toFixed(2)}%
                               </span>
                             </>
                           ) : (
                             <span>$185.42 <span className="text-lg text-emerald-400">+4.2%</span></span>
                           )}
                         </div>

                         {/* CSS Chart Visualization */}
                         <div className="w-full h-64 flex items-end gap-1">
                            {[40, 60, 45, 70, 65, 85, 80, 95, 100, 90, 110, 105, 120].map((h, i) => (
                               <div
                                 key={i}
                                 style={{ height: `${h}%` }}
                                 className="flex-1 bg-gradient-to-t from-cyan-500/20 to-cyan-500/80 rounded-t-sm hover:from-cyan-500/30 hover:to-cyan-500/90 transition-all"
                               />
                            ))}
                         </div>
                      </div>
                   </div>

                   {/* Right Data Column */}
                   <div className="col-span-12 md:col-span-3 bg-[#0B101B] p-4">
                      <div className="text-label mb-4">LIVE ORDER FLOW</div>
                      <div className="space-y-2">
                         {[1,2,3,4,5,6,7].map(i => (
                            <div key={i} className="flex justify-between text-xs font-mono-tight">
                               <span className="text-white">82.44</span>
                               <span className={i % 2 === 0 ? "text-emerald-400" : "text-red-400"}>{i * 124}0</span>
                            </div>
                         ))}
                      </div>
                   </div>

                </div>
             </div>
          </div>
        </div>

        {/* 4. TRUST METRICS */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-20">
          <div>
            <div className="text-3xl font-mono-tight text-white mb-1">$42B+</div>
            <div className="text-label">VOLUME TRACKED</div>
          </div>
          <div>
            <div className="text-3xl font-mono-tight text-white mb-1">1.2M+</div>
            <div className="text-label">LABELED ENTITIES</div>
          </div>
          <div>
            <div className="text-3xl font-mono-tight text-white mb-1">&lt;50ms</div>
            <div className="text-label">DATA LATENCY</div>
          </div>
          <div>
            <div className="text-3xl font-mono-tight text-white mb-1">487</div>
            <div className="text-label">PRO TRADERS</div>
          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-slate-500 text-sm">
        <p>&copy; 2025 Primus Systems LLC. Not financial advice.</p>
      </footer>
    </div>
  );
}
