'use client';
import React, { useState } from 'react';
import { Crosshair, Radio, Activity, Wallet, BarChart3, ShieldAlert, Layers } from 'lucide-react';
import { GlassCard } from './GlassCard';
import MarketWatchModule from './MarketWatchModule';
import TokenTerminalModule from './TokenTerminalModule';
import GenesisScannerModule from './GenesisScannerModule';
import LiquidityAnalyzerModule from './LiquidityAnalyzerModule';
import WhaleTrackerModule from './WhaleTrackerModule'; // This is your Smart Money module
import RiskMetricsModule from './RiskMetricsModule';
import SystemStatus from './SystemStatus';
import BurnStats from './BurnStats';

// COMPACT NAVIGATION CONFIG
const NAV_ITEMS = [
  { id: 'SNIPER', label: 'SNIPER', icon: Crosshair },
  { id: 'SCANNER', label: 'SCANNER', icon: Radio },
  { id: 'MACRO', label: 'MACRO', icon: Activity },
];

const PrimusQuantTerminal = () => {
  const [activeView, setActiveView] = useState('SNIPER');
  const [selectedCA, setSelectedCA] = useState('So11111111111111111111111111111111111111112');

  // The Director: Switches views when a user clicks a token anywhere
  const handleTokenSelect = (ca: string) => {
    setSelectedCA(ca);
    setActiveView('SNIPER');
  };

  return (
    <div className="h-[calc(100vh-58px)] bg-[#050505] text-gray-300 font-sans flex flex-col overflow-hidden selection:bg-green-900/50">
      
      {/* 1. HEADER: COMPACT & FUNCTIONAL */}
      <header className="h-10 border-b border-gray-800 bg-[#080808] flex items-center px-4 justify-between shrink-0 z-20">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2">
             <div className="w-4 h-4 bg-green-500/10 border border-green-500 rounded-sm flex items-center justify-center">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
             </div>
             <span className="font-mono font-bold text-gray-200 tracking-widest text-xs">
               PRIMUS<span className="text-green-500">QUANT</span>
             </span>
           </div>

           {/* Navigation Tabs */}
           <div className="flex items-center gap-1 bg-[#111] p-0.5 rounded border border-gray-800">
             {NAV_ITEMS.map((item) => (
               <button
                 key={item.id}
                 onClick={() => setActiveView(item.id)}
                 className={`flex items-center gap-2 px-3 py-1 rounded-sm text-[10px] font-mono font-bold transition-all ${
                   activeView === item.id 
                     ? 'bg-gray-800 text-white shadow-sm' 
                     : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900'
                 }`}
               >
                 <item.icon size={10} />
                 {item.label}
               </button>
             ))}
           </div>
        </div>
        
        {/* Right Side: Burn & Status */}
        <div className="flex items-center gap-4">
           <BurnStats />
           <div className="h-4 w-px bg-gray-800"></div>
           <div className="text-[10px] font-mono text-gray-500 flex gap-3">
             <span>SOL: $128.42</span>
             <span className="text-green-500">TPS: 3,102</span>
           </div>
        </div>
      </header>

      {/* 2. MAIN GRID WORKSPACE */}
      <div className="flex-1 p-2 grid grid-cols-12 gap-2 min-h-0">
        
        {/* LEFT COLUMN (2): Market Watch (Always Visible) */}
        <div className="hidden lg:col-span-2 lg:flex flex-col gap-2 min-h-0">
           <GlassCard title="MARKET WATCH" icon={BarChart3} noPadding className="flex-1">
              <MarketWatchModule onSelect={handleTokenSelect} />
           </GlassCard>
           
           {/* Mini Risk Gauge */}
           <GlassCard title="SYSTEM RISK" icon={ShieldAlert} className="h-24">
               <div className="flex flex-col items-center justify-center h-full -mt-1">
                  <div className="text-xl font-bold text-white font-mono">28.4%</div>
                  <div className="text-[9px] text-green-500 font-mono">SOLEND UTILIZATION</div>
                  <div className="w-16 h-1 bg-gray-800 mt-2 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[28%]"></div>
                  </div>
               </div>
           </GlassCard>
        </div>

        {/* CENTER COLUMN (7): The Work Area (Sniper/Scanner) */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-2 min-h-0">
           <GlassCard noPadding className="flex-1 border-blue-900/30">
              {activeView === 'SNIPER' && <TokenTerminalModule initialAddress={selectedCA} />}
              {activeView === 'SCANNER' && <GenesisScannerModule onSelectToken={handleTokenSelect} />}
              {activeView === 'MACRO' && <RiskMetricsModule />} 
           </GlassCard>
        </div>

        {/* RIGHT COLUMN (3): Intelligence Sidebar */}
        <div className="hidden lg:col-span-3 lg:flex flex-col gap-2 min-h-0">
           {/* Orderbook - Compact View */}
           <GlassCard title="ORDERBOOK DEPTH" icon={Activity} className="h-1/3">
              <div className="scale-90 origin-top-left w-[110%] -mt-2">
                 <LiquidityAnalyzerModule />
              </div> 
           </GlassCard>

           {/* Smart Money - Compact View */}
           <GlassCard title="SMART MONEY FLOW" icon={Wallet} className="flex-1" noPadding>
              <div className="text-[9px]">
                 <WhaleTrackerModule />
              </div>
           </GlassCard>
        </div>

      </div>

      {/* 3. FOOTER */}
      <div className="shrink-0">
         <SystemStatus />
      </div>

    </div>
  );
};

export default PrimusQuantTerminal;