'use client';
import React, { useState } from 'react';
import { LayoutGrid, Radio, BarChart3, Lock } from 'lucide-react';
import { GlassCard } from './GlassCard';
import MarketWatchModule from './MarketWatchModule';
import TokenTerminalModule from './TokenTerminalModule';
import GenesisScannerModule from './GenesisScannerModule';
import IntelligenceSidebar from './IntelligenceSidebar';
import SystemStatus from './SystemStatus';
import BurnStats from './BurnStats';
import TerminalWalletButton from './TerminalWalletButton';

const PrimusQuantTerminal = () => {
  const [viewMode, setViewMode] = useState<'TRADE' | 'DISCOVER'>('TRADE');
  const [selectedCA, setSelectedCA] = useState('So11111111111111111111111111111111111111112'); // Default SOL

  // "The Director" - Links the modules together
  const handleTokenSelect = (ca: string) => {
    setSelectedCA(ca);
    setViewMode('TRADE'); // Auto-switch to trade view on click
  };

  return (
    <div className="h-[calc(100vh-58px)] bg-[#050505] text-gray-300 font-sans flex flex-col overflow-hidden selection:bg-green-900/50">
      
      {/* 1. HEADER: INSTITUTIONAL COMMAND BAR */}
      <header className="h-10 border-b border-gray-800 bg-[#080808] flex items-center px-4 justify-between shrink-0 z-20">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2">
             <div className="w-4 h-4 bg-green-500/10 border border-green-500 rounded-sm flex items-center justify-center">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
             </div>
             <span className="font-mono font-bold text-gray-200 tracking-widest text-xs">
               PRIMUS<span className="text-green-500">QUANT</span>
             </span>
             <span className="px-1.5 py-0.5 rounded bg-[#111] border border-gray-800 text-[8px] text-gray-500 font-mono tracking-tight hidden md:inline-block">
               INSTITUTIONAL v1.0
             </span>
           </div>

           <div className="h-4 w-px bg-gray-800"></div>

           {/* MODE SWITCHER */}
           <div className="flex bg-[#111] rounded-sm p-0.5 border border-gray-800">
               <button
                 onClick={() => setViewMode('TRADE')}
                 className={`flex items-center gap-2 px-3 py-1 rounded-sm text-[10px] font-mono font-bold transition-all ${
                   viewMode === 'TRADE' ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-white'
                 }`}
               >
                 <LayoutGrid size={10} /> TERMINAL
               </button>
               <button
                 onClick={() => setViewMode('DISCOVER')}
                 className={`flex items-center gap-2 px-3 py-1 rounded-sm text-[10px] font-mono font-bold transition-all ${
                   viewMode === 'DISCOVER' ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-white'
                 }`}
               >
                 <Radio size={10} /> DISCOVERY
               </button>
           </div>
        </div>
        
        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
           <BurnStats />
           <TerminalWalletButton />
        </div>
      </header>

      {/* 2. THE TRI-PANE LAYOUT (The Framework's Core) */}
      <div className="flex-1 p-2 grid grid-cols-12 gap-2 min-h-0">
        
        {/* A. LEFT FLANK (2 cols): MARKET WATCH */}
        {/* Always visible. Keep your eye on the market. */}
        <div className="hidden lg:col-span-2 lg:flex flex-col min-h-0">
           <GlassCard title="MARKET WATCH" icon={BarChart3} noPadding className="h-full">
              <MarketWatchModule onSelect={handleTokenSelect} />
           </GlassCard>
        </div>

        {/* B. CENTER STAGE (7 cols): THE WEAPON */}
        {/* Where execution happens. */}
        <div className="col-span-12 lg:col-span-7 flex flex-col min-h-0">
           <GlassCard noPadding className={`h-full border-opacity-30 ${viewMode === 'TRADE' ? 'border-blue-500' : 'border-orange-500'}`}>
              {viewMode === 'TRADE' ? (
                // Sniper Module (Chart + Trade)
                <TokenTerminalModule initialAddress={selectedCA} />
              ) : (
                // Scanner Module (New Mints)
                <GenesisScannerModule onSelectToken={handleTokenSelect} />
              )}
           </GlassCard>
        </div>

        {/* C. RIGHT FLANK (3 cols): CONTEXTUAL INTELLIGENCE */}
        {/* The "Wedge". Verifiable Truth live next to the chart. */}
        <div className="hidden lg:col-span-3 lg:flex flex-col min-h-0">
           <IntelligenceSidebar />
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