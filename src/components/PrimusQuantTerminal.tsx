import React, { useState } from 'react';
import { Terminal, Activity, ChevronDown, Wallet, ArrowUpRight, ArrowDownRight, Zap, Layers, BarChart3, Lock } from 'lucide-react';

const PrimusQuantTerminal = () => {
  // Simulating the "Macro Overview" being open by default
  const [activeSection, setActiveSection] = useState('MACRO');

  // Data mapping based on your prompt
  const marketData = [
    { label: 'SOL Price', value: '$185.20', change: '+2.1%', trend: 'up' },
    { label: 'Market Cap', value: '$87.2B', change: '+3.4%', trend: 'up' },
    { label: '24h Volume', value: '$3.2B', change: '-1.2%', trend: 'down' },
    { label: 'TVL', value: '$4.8B', change: '+5.7%', trend: 'up' },
    { label: 'Active Addrs', value: '1.2M', change: '+8.3%', trend: 'up' },
    { label: 'Network Fees', value: '$420K', change: '+12.1%', trend: 'up' },
  ];

  const menuItems = [
    { id: 'MACRO', label: 'MACRO OVERVIEW', icon: <Activity size={16} /> },
    { id: 'FUNDING', label: 'FUNDING & BASIS', icon: <BarChart3 size={16} /> },
    { id: 'SMART', label: 'SMART MONEY FLOWS', icon: <Wallet size={16} /> },
    { id: 'LIQUIDITY', label: 'LIQUIDITY & ORDERBOOK', icon: <Layers size={16} /> },
    { id: 'RISK', label: 'ON-CHAIN RISK METRICS', icon: <Lock size={16} /> },
    { id: 'ALPHA', label: 'ALPHA MODULES (INSTITUTIONAL)', icon: <Zap size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 font-sans selection:bg-green-900 selection:text-green-100">
      
      {/* --- TOP HUD / TICKER --- */}
      <header className="border-b border-gray-800 bg-[#0a0a0a]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          
          {/* Logo Area */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500/10 border border-green-500/50 rounded flex items-center justify-center text-green-400">
              <Terminal size={18} />
            </div>
            <span className="font-mono font-bold text-white tracking-wider">
              PRIMUS<span className="text-green-400">QUANT</span>™
            </span>
          </div>

          {/* Scrolling Ticker Data (Hidden on mobile, visible desktop) */}
          <div className="hidden md:flex items-center gap-6 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">SOL/USD</span>
              <span className="text-white">$135.67</span>
              <span className="text-red-400 flex items-center">▼ 1.62%</span>
            </div>
            <div className="w-px h-4 bg-gray-800"></div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">TPS</span>
              <span className="text-green-400">2,847</span>
            </div>
            <div className="w-px h-4 bg-gray-800"></div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Whale 24h</span>
              <span className="text-green-400">+$84M</span>
            </div>
          </div>

          {/* Connect Button */}
          <button className="bg-gray-100 hover:bg-white text-black text-xs font-bold py-2 px-4 rounded transition-all shadow-[0_0_10px_rgba(255,255,255,0.2)]">
            CONNECT WALLET
          </button>
        </div>
      </header>

      {/* --- MAIN DASHBOARD --- */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Header Text */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-2xl font-light text-white mb-2">Institutional-Grade Solana Research Terminal</h1>
          <p className="text-xs text-gray-500 font-mono">BLOOMBERG TERMINAL OF SOLANA | USED BY 10K+ DEGENS & INSTITUTIONS</p>
        </div>

        {/* Dashboard Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: NAVIGATION MODULES */}
          <div className="lg:col-span-3 space-y-2">
            {menuItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full text-left px-4 py-3 rounded border font-mono text-xs tracking-wide flex items-center justify-between transition-all
                  ${activeSection === item.id 
                    ? 'bg-green-500/10 border-green-500/50 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.1)]' 
                    : 'bg-[#0f0f0f] border-gray-800 hover:border-gray-600 text-gray-400'}`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </div>
                {activeSection === item.id && <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>}
              </button>
            ))}
          </div>

          {/* RIGHT COLUMN: DATA DISPLAY */}
          <div className="lg:col-span-9">
            
            {/* MACRO OVERVIEW PANEL */}
            {activeSection === 'MACRO' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Sentiment Banner */}
                <div className="mb-6 p-4 rounded-xl border border-green-900/50 bg-gradient-to-r from-green-900/20 to-transparent flex items-center justify-between">
                  <div>
                    <div className="text-gray-400 text-xs font-mono uppercase mb-1">Market Sentiment</div>
                    <div className="text-2xl font-bold text-white flex items-center gap-2">
                      68 / 100 
                      <span className="text-green-400 text-sm font-mono px-2 py-0.5 bg-green-400/10 rounded border border-green-400/20">BULLISH</span>
                    </div>
                  </div>
                  <div className="hidden sm:block text-right">
                    <div className="text-xs text-green-400 font-mono">Strong buy pressure detected</div>
                    <div className="text-xs text-gray-500">Updated 15s ago</div>
                  </div>
                </div>

                {/* Data Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {marketData.map((data, idx) => (
                    <div key={idx} className="bg-[#0f0f0f] border border-gray-800 p-4 rounded-lg hover:border-gray-600 transition-colors group">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-gray-500 text-xs font-mono uppercase">{data.label}</span>
                        {data.trend === 'up' 
                          ? <ArrowUpRight size={16} className="text-green-500 opacity-50 group-hover:opacity-100" />
                          : <ArrowDownRight size={16} className="text-red-500 opacity-50 group-hover:opacity-100" />
                        }
                      </div>
                      <div className="text-xl font-medium text-white font-mono tracking-tight">{data.value}</div>
                      <div className={`text-xs font-mono mt-1 ${data.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                        {data.change}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Placeholder Chart Area */}
                <div className="mt-6 p-6 bg-[#0f0f0f] border border-gray-800 rounded-lg h-64 flex flex-col items-center justify-center text-gray-600 border-dashed">
                  <Activity size={48} className="mb-4 opacity-20" />
                  <p className="text-sm font-mono">INTERACTIVE CHART VISUALIZATION MODULE</p>
                </div>
              </div>
            )}
            
            {activeSection !== 'MACRO' && (
              <div className="h-full flex items-center justify-center border border-dashed border-gray-800 rounded-lg text-gray-600 font-mono text-sm">
                MODULE LOCKED // CONNECT WALLET TO ACCESS
              </div>
            )}

          </div>
        </div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-gray-900 mt-12 py-6 text-center">
        <p className="text-gray-600 text-xs font-mono">
          Data delayed by 15 seconds | Not financial advice | Do your own research
        </p>
        <p className="text-gray-700 text-[10px] mt-2 font-mono">
          © 2025 PRIMUSQUANT. ALL RIGHTS RESERVED.
        </p>
      </footer>

    </div>
  );
};

export default PrimusQuantTerminal;
