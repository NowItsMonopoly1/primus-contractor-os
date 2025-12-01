import React, { useState } from 'react';
import { Terminal, Activity, ChevronDown, Wallet, ArrowUpRight, ArrowDownRight, Zap, Layers, BarChart3, Lock, Copy, ExternalLink, Filter, Crosshair, Radio } from 'lucide-react';
import QuantMetricCard from './QuantMetricCard';
import WhaleTrackerModule from './WhaleTrackerModule';
import LiquidityAnalyzerModule from './LiquidityAnalyzerModule';
import RiskMetricsModule from './RiskMetricsModule';
import FundingBasisModule from './FundingBasisModule';
import AlphaSignalsModule from './AlphaSignalsModule';
import TokenTerminalModule from './TokenTerminalModule';
import GenesisScannerModule from './GenesisScannerModule';
import SystemStatus from './SystemStatus'; // <--- IMPORT
import { useMarketData } from '../hooks/useMarketData';

const PrimusQuantTerminal = () => {
  const [activeSection, setActiveSection] = useState('GENESIS_SCANNER'); // Default to Scanner
  const [walletConnected, setWalletConnected] = useState(false);
  // NEW: State to hold the selected token CA
  const [selectedToken, setSelectedToken] = useState('So11111111111111111111111111111111111111112');

  // Live Market Data Hook
  const { solPrice, priceChange, tps, loading } = useMarketData();

  // The "Director" Function
  const handleSelectToken = (address: string) => {
    setSelectedToken(address);      // 1. Set the CA
    setActiveSection('TOKEN_TERMINAL'); // 2. Auto-switch to Sniper View
  };

  // 2. DYNAMICALLY build the marketData array using the live variables
  // We replace the hardcoded values with `solPrice` and `tps`
  const marketData = [
    { 
      label: 'SOL Price', 
      value: loading ? 'SYNCING...' : `$${solPrice}`, 
      change: priceChange, 
      trend: 'up', 
      confidence: 99.9, 
      source: 'JUPITER AGG', // Matches our Primary API
      latency: '12ms' 
    },
    { 
      label: 'Market Cap', 
      // Rudimentary calculation: Price * Supply (approx 460M SOL) or keep static for now
      value: loading ? '...' : `$${(parseFloat(solPrice) * 0.462).toFixed(1)}B`, 
      change: '+1.2%', 
      trend: 'up', 
      confidence: 99.9, 
      source: 'COINGECKO', 
      latency: '400ms' 
    },
    { label: '24h Volume', value: '$3.2B', change: '-1.2%', trend: 'down', confidence: 95.0, source: 'DEX SCREENER', latency: '1.2s' },
    { label: 'TVL', value: '$4.8B', change: '+5.7%', trend: 'up', confidence: 98.5, source: 'DEFILLAMA', latency: '2s' },
    { label: 'Active Addrs', value: '1.2M', change: '+8.3%', trend: 'up', confidence: 92.0, source: 'RPC NODE A', latency: '45ms' },
    { 
      label: 'Network TPS', // Renamed from Fees to match the live data availability
      value: loading ? '...' : tps.toLocaleString(), 
      change: tps > 3000 ? 'CONGESTED' : 'OPTIMAL', 
      trend: 'up', 
      confidence: 100, 
      source: 'SOLANA RPC', 
      latency: 'Real-time' 
    },
  ];

  // --- MOCK DATA FOR SMART MONEY ---
  const whaleData = [
    { time: '10:42:05', wallet: '9xQe...jk2P', type: 'BUY', token: 'SOL', amount: '$245,000', size: 'WHALE', impact: 'HIGH' },
    { time: '10:41:58', wallet: 'Dn4o...Lq9s', type: 'SELL', token: 'BONK', amount: '$12,400', size: 'SHRIMP', impact: 'LOW' },
    { time: '10:41:45', wallet: 'Ah9d...mX21', type: 'BUY', token: 'WIF', amount: '$850,000', size: 'MEGA', impact: 'CRITICAL' },
    { time: '10:41:30', wallet: '8sQq...Pz99', type: 'SELL', token: 'SOL', amount: '$150,000', size: 'WHALE', impact: 'MED' },
    { time: '10:41:12', wallet: '3nRr...Tk88', type: 'BUY', token: 'JUP', amount: '$45,000', size: 'SHARK', impact: 'LOW' },
    { time: '10:40:55', wallet: 'Ep2w...Mn55', type: 'BUY', token: 'SOL', amount: '$1.2M', size: 'MEGA', impact: 'CRITICAL' },
    { time: '10:40:22', wallet: '5xYy...Qw11', type: 'SELL', token: 'POPCAT', amount: '$32,000', size: 'SHARK', impact: 'LOW' },
  ];

  const menuItems = [
    { id: 'TOKEN_TERMINAL', label: 'TOKEN SNIPER', icon: <Crosshair size={16} /> },
    { id: 'GENESIS_SCANNER', label: 'GENESIS SCANNER', icon: <Radio size={16} /> },
    { id: 'MACRO', label: 'MACRO OVERVIEW', icon: <Activity size={16} /> },
    { id: 'FUNDING', label: 'FUNDING & BASIS', icon: <BarChart3 size={16} /> },
    { id: 'SMART', label: 'SMART MONEY FLOWS', icon: <Wallet size={16} /> },
    { id: 'LIQUIDITY', label: 'LIQUIDITY & ORDERBOOK', icon: <Layers size={16} /> },
    { id: 'RISK', label: 'ON-CHAIN RISK METRICS', icon: <Lock size={16} /> },
    { id: 'ALPHA', label: 'ALPHA MODULES (INSTITUTIONAL)', icon: <Zap size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 font-sans selection:bg-green-900 selection:text-green-100 pb-20">
      
      {/* --- TOP HUD --- */}
      <header className="border-b border-gray-800 bg-[#0a0a0a]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500/10 border border-green-500/50 rounded flex items-center justify-center text-green-400">
              <Terminal size={18} />
            </div>
            <span className="font-mono font-bold text-white tracking-wider">
              PRIMUS<span className="text-green-400">QUANT</span>™
            </span>
          </div>

          {/* Scrolling Ticker Data - NOW LIVE */}
          <div className="hidden md:flex items-center gap-6 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">SOL/USD</span>
              {loading ? (
                <span className="text-gray-600 animate-pulse">LOADING...</span>
              ) : (
                <>
                  <span className="text-white">${solPrice}</span>
                  <span className="text-green-400 flex items-center">▲ {priceChange}</span>
                </>
              )}
            </div>
            <div className="w-px h-4 bg-gray-800"></div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">TPS</span>
              <span className={`transition-colors duration-500 ${tps > 2500 ? 'text-green-400' : 'text-yellow-500'}`}>
                {loading ? '...' : tps.toLocaleString()}
              </span>
            </div>
            <div className="w-px h-4 bg-gray-800"></div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Whale 24h</span>
              <span className="text-green-400">+$84M</span> {/* Keeping this mock for now */}
            </div>
          </div>

          <button 
            onClick={() => setWalletConnected(!walletConnected)}
            className={`text-xs font-bold py-2 px-4 rounded transition-all shadow-[0_0_10px_rgba(255,255,255,0.1)] font-mono
            ${walletConnected ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-gray-100 hover:bg-white text-black'}`}
          >
            {walletConnected ? '• CONNECTED' : 'CONNECT WALLET'}
          </button>
        </div>
      </header>

      {/* --- MAIN DASHBOARD --- */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* NAVIGATION */}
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

          {/* DATA DISPLAY AREA */}
          <div className="lg:col-span-9">
            
            {/* VIEW: MACRO OVERVIEW */}
            {activeSection === 'MACRO' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="mb-6 p-4 rounded-xl border border-green-900/50 bg-gradient-to-r from-green-900/20 to-transparent flex items-center justify-between">
                  <div>
                    <div className="text-gray-400 text-xs font-mono uppercase mb-1">Market Sentiment</div>
                    <div className="text-2xl font-bold text-white flex items-center gap-2">
                      68 / 100 
                      <span className="text-green-400 text-sm font-mono px-2 py-0.5 bg-green-400/10 rounded border border-green-400/20">BULLISH</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-green-400 font-mono">Strong buy pressure detected</div>
                    <div className="text-xs text-gray-500">Updated 15s ago</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {marketData.map((data, idx) => (
                    <QuantMetricCard 
                      key={idx}
                      label={data.label}
                      value={data.value}
                      change={data.change}
                      trend={data.trend as 'up' | 'down'}
                      confidence={data.confidence}
                      source={data.source}
                      latency={data.latency}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: SMART MONEY FLOWS */}
            {activeSection === 'SMART' && (
              <WhaleTrackerModule />
            )}

            {/* VIEW: LIQUIDITY & ORDERBOOK */}
            {activeSection === 'LIQUIDITY' && (
              <LiquidityAnalyzerModule />
            )}

            {/* VIEW: ON-CHAIN RISK METRICS */}
            {activeSection === 'RISK' && (
              <RiskMetricsModule />
            )}

            {/* VIEW: FUNDING & BASIS */}
            {activeSection === 'FUNDING' && (
              <FundingBasisModule />
            )}

            {/* VIEW: ALPHA SIGNALS */}
            {activeSection === 'ALPHA' && (
              <AlphaSignalsModule />
            )}

            {/* VIEW: TOKEN SNIPER TERMINAL */}
            {activeSection === 'TOKEN_TERMINAL' && (
              <TokenTerminalModule initialAddress={selectedToken} />
            )}

            {/* VIEW: GENESIS SCANNER */}
            {activeSection === 'GENESIS_SCANNER' && (
              <GenesisScannerModule onSelectToken={handleSelectToken} />
            )}

            {/* LOCKED MODULES */}
            {activeSection !== 'MACRO' && activeSection !== 'SMART' && activeSection !== 'LIQUIDITY' && activeSection !== 'RISK' && activeSection !== 'FUNDING' && activeSection !== 'ALPHA' && activeSection !== 'TOKEN_TERMINAL' && activeSection !== 'GENESIS_SCANNER' && (
              <div className="h-64 flex flex-col items-center justify-center border border-dashed border-gray-800 rounded-lg text-gray-600 font-mono text-sm bg-[#0a0a0a]">
                <Lock size={32} className="mb-3 opacity-20" />
                <span>MODULE LOCKED // REQUIRES TIER 2 ACCESS</span>
                <span className="text-xs mt-2 text-gray-700">Connect wallet to verify holdings</span>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* FOOTER: SYSTEM STATUS */}
      <SystemStatus />  {/* <--- ADD THIS AT THE BOTTOM */}

    </div>
  );
};

export default PrimusQuantTerminal;
