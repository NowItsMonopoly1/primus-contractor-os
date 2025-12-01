'use client';
import React, { useState } from 'react';
import { LayoutGrid, ArrowLeft, Cpu } from 'lucide-react';
import Link from 'next/link';

// Import our components
import SignalStreamModule from '../../components/SignalStreamModule';
import TerminalWalletButton from '../../components/TerminalWalletButton';
import TradeWidget from '../../components/TradeWidget';
import AgentTitleManager from '../../components/AgentTitleManager';

const AgentThoughtLog = () => {
  const thoughts = [
    { time: '14:23:05', status: 'INIT', message: 'Neural inference engine online. Syncing DexScreener feeds.' },
    { time: '14:23:07', status: 'SCAN', message: 'Analyzing 42,847 pair addresses. Multi-factor scoring enabled.' },
    { time: '14:23:09', status: 'TECH', message: 'Technical layer: RSI + MACD calculated across 100 candles.' },
    { time: '14:23:11', status: 'CHAIN', message: 'On-chain layer: Wallet participation score computed.' },
    { time: '14:23:13', status: 'READY', message: 'All layers converged. Signal stream live. Awaiting anomalies.' },
  ];

  return (
    <div className="bg-[#0a0a0a] border-b border-gray-800 px-6 py-4 max-h-32 overflow-y-auto font-mono text-[10px] space-y-1 scrollbar-hide">
      {thoughts.map((t, i) => (
        <div key={i} className="text-gray-600 flex items-center gap-3">
          <span className="text-gray-700 w-12">{t.time}</span>
          <span className={`w-12 font-bold ${
            t.status === 'INIT' ? 'text-yellow-500' :
            t.status === 'SCAN' ? 'text-blue-500' :
            t.status === 'TECH' ? 'text-purple-500' :
            t.status === 'CHAIN' ? 'text-cyan-500' :
            'text-green-500'
          }`}>
            [{t.status}]
          </span>
          <span className="text-gray-400">{t.message}</span>
        </div>
      ))}
    </div>
  );
};

const BurnStats = () => (
  <div className="flex items-center gap-4 font-mono text-xs">
    <div className="text-center">
      <div className="text-gray-500">24h Burns</div>
      <div className="text-green-400 font-bold">$847K</div>
    </div>
    <div className="w-px h-6 bg-gray-800"></div>
    <div className="text-center">
      <div className="text-gray-500">MRR</div>
      <div className="text-green-400 font-bold">$34.2K</div>
    </div>
  </div>
);

const SystemStatus = () => (
  <div className="h-12 border-t border-gray-800 bg-[#080808] px-6 flex items-center justify-between font-mono text-xs text-gray-500">
    <div>Data delayed by 8 seconds | Multi-factor synthesis active | Not financial advice</div>
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
      SYSTEM OPERATIONAL
    </div>
  </div>
);

export default function AgentPage() {
  const [tradeOpen, setTradeOpen] = useState(false);
  const [selectedToken, setSelectedToken] = useState('So11111111111111111111111111111111111111112');

  const handleTrade = (mint: string) => {
    setSelectedToken(mint);
    setTradeOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 font-sans flex flex-col selection:bg-green-900/50 relative overflow-hidden">
      
      {/* DYNAMIC BROWSER TITLE */}
      <AgentTitleManager />
      
      {/* RETINAL SCAN OVERLAY */}
      <div className="scan-overlay"></div>
      
      {/* NEURAL MESH BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_50%_200px,#111,transparent)]"></div>
         <svg className="absolute inset-0 w-full h-full neural-grid" xmlns="http://www.w3.org/2000/svg">
           <defs>
             <pattern id="neural-grid" width="40" height="40" patternUnits="userSpaceOnUse">
               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(34, 197, 94, 0.08)" strokeWidth="1"/>
             </pattern>
           </defs>
           <rect width="100%" height="100%" fill="url(#neural-grid)" />
         </svg>
         <div className="data-stream-bg absolute inset-0 opacity-30"></div>
      </div>

      {/* AGENT HEADER */}
      <header className="h-14 border-b border-gray-800 bg-[#080808]/90 backdrop-blur-sm flex items-center px-6 justify-between shrink-0 z-20 shadow-2xl relative">
        <div className="flex items-center gap-6">
           {/* Back to Home Link */}
           <Link href="/" className="p-2 hover:bg-[#111] rounded-full text-gray-500 hover:text-white transition-colors">
             <ArrowLeft size={16} />
           </Link>

           <div className="flex items-center gap-3">
             <div className="relative">
               <div className="w-8 h-8 bg-green-900/10 border border-green-500 rounded-lg flex items-center justify-center relative z-10">
                 <Cpu className="text-green-500 animate-pulse" size={18} />
               </div>
               <div className="absolute inset-0 bg-green-500 blur-lg opacity-20 animate-pulse"></div>
             </div>
             <div>
               <h1 className="font-mono font-bold text-gray-100 tracking-widest text-lg leading-none">
                 PRIMUS<span className="text-green-500">_CORE</span>
               </h1>
               <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase flex items-center gap-2">
                 v1.0.4 <span className="w-1 h-1 bg-green-500 rounded-full"></span> ONLINE
               </span>
             </div>
           </div>
        </div>
        
        {/* CENTER: REVENUE PROOF */}
        <div className="hidden md:block">
           <BurnStats />
        </div>

        {/* RIGHT: SYSTEM ACCESS */}
        <div>
           <TerminalWalletButton />
        </div>
      </header>

      {/* THE BRAIN (Thought Log) */}
      <div className="relative z-10">
        <AgentThoughtLog />
      </div>

      {/* THE STREAM (Main Interface) */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 md:p-6 flex flex-col min-h-0 relative z-10">
         <div className="flex-1 border border-gray-800 rounded-xl overflow-hidden shadow-2xl bg-[#0a0a0a] relative">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-green-900/5 blur-[100px] pointer-events-none"></div>
            
            <SignalStreamModule onTrade={handleTrade} />
         </div>
      </main>

      {/* FOOTER */}
      <div className="shrink-0 relative z-10">
         <SystemStatus />
      </div>

      {/* EXECUTION LAYER */}
      <TradeWidget 
        isOpen={tradeOpen} 
        onClose={() => setTradeOpen(false)} 
        defaultOutputMint={selectedToken}
      />

    </div>
  );
}