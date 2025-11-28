'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp,
  AlertTriangle,
  Terminal,
  Download,
  Maximize2,
  Activity,
  Zap
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, YAxis, XAxis, Tooltip } from 'recharts';
import ProGate from '@/src/components/pro/ProGate';
import { useEffect, useState } from 'react';

export const dynamic = 'force-dynamic';

interface SolPriceData {
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  lastUpdated: string;
}

// --- MOCK DATA ---
const priceData = Array.from({ length: 40 }, (_, i) => ({
  time: i,
  value: 180 + Math.random() * 15 + (i * 0.5)
}));

const whaleData = [
  { entity: 'Binance Cold 4', label: 'Exchange', asset: 'SOL', value: '$12.4M', type: 'inflow', time: '2m' },
  { entity: 'Alameda Liquidator', label: 'Distressed', asset: 'USDC', value: '$4.1M', type: 'outflow', time: '5m' },
  { entity: 'Jump Trading', label: 'MM', asset: 'JUP', value: '$850K', type: 'inflow', time: '12m' },
  { entity: 'Wallet 8x...F2', label: 'Smart Money', asset: 'RAY', value: '$2.2M', type: 'inflow', time: '14m' },
];

const revenueData = [
  { name: 'Jupiter', fee: '$46.2M', rev: '$12.1M', trend: '+15%' },
  { name: 'Raydium', fee: '$28.4M', rev: '$8.5M', trend: '+8%' },
  { name: 'Jito', fee: '$18.1M', rev: '$16.2M', trend: '+22%' },
];

// --- COMPONENTS ---

type PanelProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
  accent?: 'neutral' | 'red' | 'cyan';
};

const Panel = ({ title, children, className = '', accent = 'neutral' }: PanelProps) => {
  const borders: Record<'neutral' | 'red' | 'cyan', string> = {
    neutral: 'border-[var(--pro-border)]',
    red: 'border-[rgba(255,51,102,0.4)] shadow-[0_0_20px_-10px_rgba(255,51,102,0.3)]',
    cyan: 'border-[rgba(0,212,255,0.4)] shadow-[0_0_20px_-10px_rgba(0,212,255,0.2)]'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`bg-[var(--pro-card)] border ${borders[accent]} p-4 flex flex-col ${className}`}
    >
      <div className="flex justify-between items-center mb-4 border-b border-[var(--pro-border)]/50 pb-2">
        <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--pro-muted)] flex items-center gap-2">
          {accent === 'red' && <AlertTriangle size={12} className="text-[var(--pro-red)]" />}
          {accent === 'cyan' && <Zap size={12} className="text-[var(--pro-cyan)]" />}
          {title}
        </h3>
        <Maximize2 size={12} className="text-[var(--pro-muted)] hover:text-white cursor-pointer" />
      </div>
      <div className="flex-1 overflow-hidden relative">
        {children}
      </div>
    </motion.div>
  );
};

// --- MAIN PAGE ---

export default function ProPage() {
  const isProMember = false; // Simulate non-pro user for paywall demo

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
        setSolPrice({
          price: 185.20,
          change24h: 2.1,
          marketCap: 0,
          volume24h: 0,
          lastUpdated: new Date().toISOString(),
        });
      } finally {
        setLoading(false);
      }
    }

    fetchSolPrice();
    const interval = setInterval(fetchSolPrice, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--pro-bg)] text-sm text-[var(--pro-text)] p-2 md:p-4 overflow-hidden">
      {!isProMember && <ProGate />}
      <div className={!isProMember ? "blur-[2px] pointer-events-none select-none" : ""}>

      {/* HEADER: Terminal Status Bar */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4 gap-4 border-b border-[var(--pro-border)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[var(--pro-red)] rounded-sm animate-pulse"></div>
            <h1 className="text-xl font-bold tracking-tight text-white font-mono">
              PRIMUS<span className="text-[var(--pro-red)]">PRO</span>
            </h1>
          </div>
          <p className="text-xs text-[var(--pro-muted)] font-mono mt-1">INSTITUTIONAL INTELLIGENCE UNIT // V2.4.1</p>
        </div>

        <div className="flex gap-6 font-mono text-xs">
          <div className="text-right">
            <div className="text-[var(--pro-muted)]">SOL PRICE</div>
            <div className="text-[var(--pro-cyan)] font-bold text-lg">
              {loading ? '$---.--' : solPrice ? `$${solPrice.price.toFixed(2)}` : '$185.20'}
            </div>
          </div>
          <div className="text-right hidden md:block">
            <div className="text-[var(--pro-muted)]">TPS (LIVE)</div>
            <div className="text-white">3,492</div>
          </div>
          <div className="text-right hidden md:block">
            <div className="text-[var(--pro-muted)]">EPOCH 524</div>
            <div className="text-white">84%</div>
          </div>
        </div>
      </header>

      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[80vh]">

        {/* 1. FINANCIALS (Token Terminal Competitor) - Col Span 4 */}
        <Panel title="PROTOCOL REVENUE (24H)" className="md:col-span-4" accent="neutral">
          <table className="w-full text-left border-collapse">
            <thead className="text-[10px] text-[var(--pro-muted)] uppercase font-mono border-b border-[var(--pro-border)]">
              <tr>
                <th className="pb-2 pl-1">Protocol</th>
                <th className="pb-2 text-right">Fees</th>
                <th className="pb-2 text-right">Revenue</th>
                <th className="pb-2 text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="font-mono text-xs">
              {revenueData.map((item, i) => (
                <tr key={i} className="group hover:bg-white/5 transition-colors cursor-pointer border-b border-[var(--pro-border)]/30">
                  <td className="py-3 pl-1 text-white font-bold">{item.name}</td>
                  <td className="py-3 text-right text-[var(--pro-muted)]">{item.fee}</td>
                  <td className="py-3 text-right text-white">{item.rev}</td>
                  <td className="py-3 text-right text-[var(--pro-cyan)]">{item.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 pt-4 border-t border-[var(--pro-border)]/50 text-center">
            <button type="button" className="text-[10px] font-mono text-[var(--pro-muted)] hover:text-white flex items-center justify-center gap-2 w-full">
              <Download size={12} /> EXPORT CSV (INSTITUTIONAL)
            </button>
          </div>
        </Panel>

        {/* 2. CHART (Visual Context) - Col Span 5 */}
        <Panel title="SOLANA AGGREGATED TVL" className="md:col-span-5 relative" accent="cyan">
          <div className="absolute top-2 right-2 z-10">
             <span className="bg-[var(--pro-cyan)]/10 text-[var(--pro-cyan)] text-[10px] font-mono px-2 py-1 rounded border border-[var(--pro-cyan)]/20">LIVE</span>
          </div>
          <div className="h-full w-full min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={priceData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00D4FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" hide />
                <YAxis domain={['auto', 'auto']} hide />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0D1117', borderColor: '#30363D' }}
                  itemStyle={{ color: '#00D4FF', fontFamily: 'monospace' }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#00D4FF"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorVal)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* 3. AI ALERTS (The "Alpha") - Col Span 3 */}
        <Panel title="AI SYNTHESIS" className="md:col-span-3" accent="cyan">
          <div className="space-y-3 h-full overflow-y-auto">
            <div className="bg-[var(--pro-cyan)]/5 border border-[var(--pro-cyan)]/20 p-3 rounded-sm">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[var(--pro-cyan)] font-bold text-xs">LONG: JUPITER</span>
                <span className="text-[10px] bg-[var(--pro-cyan)] text-black px-1 font-bold">84%</span>
              </div>
              <p className="text-[10px] text-[var(--pro-muted)] font-mono mb-2">
                Whale accumulation detected on Binance. Sentiment +14%.
              </p>
              <div className="text-xs font-mono text-white text-right">+18.2% PROJ. ROI</div>
            </div>

            <div className="bg-[var(--pro-red)]/5 border border-[var(--pro-red)]/20 p-3 rounded-sm opacity-60">
               <div className="flex justify-between items-start mb-1">
                <span className="text-[var(--pro-red)] font-bold text-xs">SHORT: BONK</span>
                <span className="text-[10px] bg-[var(--pro-red)] text-black px-1 font-bold">72%</span>
              </div>
              <p className="text-[10px] text-[var(--pro-muted)] font-mono">
                Distribution pattern in top 10 holders.
              </p>
            </div>
          </div>
        </Panel>

        {/* 4. LIQUIDATIONS (Risk Manager) - Col Span 4 */}
        <Panel title="LIQUIDATION HEATMAP" className="md:col-span-4" accent="red">
          <div className="flex flex-col h-full justify-between">
            <div className="text-center py-4">
              <div className="text-4xl font-mono font-bold text-white tracking-tighter">$211<span className="text-[var(--pro-red)]">M</span></div>
              <div className="text-[10px] text-[var(--pro-muted)] uppercase mt-1">Total Liquidation Risk (Use Stop Loss)</div>
            </div>
            <div className="space-y-1 font-mono text-xs">
              <div className="flex justify-between p-2 bg-[var(--pro-red)]/10 border-l-2 border-[var(--pro-red)]">
                <span>NEAR ($172.50)</span>
                <span className="text-[var(--pro-red)] font-bold">$45M</span>
              </div>
              <div className="flex justify-between p-2 hover:bg-white/5 border-l-2 border-transparent">
                <span>MID ($168.00)</span>
                <span className="text-[var(--pro-muted)]">$120M</span>
              </div>
              <div className="flex justify-between p-2 hover:bg-white/5 border-l-2 border-transparent">
                <span>DEEP ($155.00)</span>
                <span className="text-[var(--pro-muted)]">$311M</span>
              </div>
            </div>
          </div>
        </Panel>

        {/* 5. WHALE INTELLIGENCE (Arkham Competitor) - Col Span 8 */}
        <Panel title="SMART MONEY INFLOWS" className="md:col-span-8" accent="neutral">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-[10px] text-[var(--pro-muted)] uppercase font-mono border-b border-[var(--pro-border)]">
                <tr>
                  <th className="pb-2 pl-2">Entity</th>
                  <th className="pb-2">Tag</th>
                  <th className="pb-2">Asset</th>
                  <th className="pb-2">Type</th>
                  <th className="pb-2 text-right">Value</th>
                  <th className="pb-2 text-right pr-2">Time</th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs">
                {whaleData.map((tx, i) => (
                  <tr key={i} className="group hover:bg-white/5 transition-colors border-b border-[var(--pro-border)]/20">
                    <td className="py-2 pl-2 font-bold text-white">{tx.entity}</td>
                    <td className="py-2">
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-[var(--pro-border)] text-[var(--pro-muted)]">
                        {tx.label}
                      </span>
                    </td>
                    <td className="py-2 text-white">{tx.asset}</td>
                    <td className={`py-2 ${tx.type === 'inflow' ? 'text-[var(--pro-cyan)]' : 'text-[var(--pro-red)]'}`}>
                      {tx.type.toUpperCase()}
                    </td>
                    <td className="py-2 text-right text-white">{tx.value}</td>
                    <td className="py-2 text-right pr-2 text-[var(--pro-muted)]">{tx.time} ago</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

      </div>
      </div>
    </div>
  );
}
