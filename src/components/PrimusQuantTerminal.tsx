import React, { useState } from 'react';
import { Terminal, Activity, ChevronDown, Wallet, ArrowUpRight, ArrowDownRight, Zap, Layers, BarChart3, Lock, Copy, ExternalLink, Filter } from 'lucide-react';

const PrimusQuantTerminal = () => {
  const [activeSection, setActiveSection] = useState('MACRO');
  const [walletConnected, setWalletConnected] = useState(false);

  // --- MOCK DATA FOR MACRO ---
  const marketData = [
    { label: 'SOL Price', value: '$185.20', change: '+2.1%', trend: 'up' },
    { label: 'Market Cap', value: '$87.2B', change: '+3.4%', trend: 'up' },
    { label: '24h Volume', value: '$3.2B', change: '-1.2%', trend: 'down' },
    { label: 'TVL', value: '$4.8B', change: '+5.7%', trend: 'up' },
    { label: 'Active Addrs', value: '1.2M', change: '+8.3%', trend: 'up' },
    { label: 'Network Fees', value: '$420K', change: '+12.1%', trend: 'up' },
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

          <div className="hidden md:flex items-center gap-6 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">SOL/USD</span>
              <span className="text-white">$185.20</span>
              <span className="text-green-400 flex items-center">▲ 2.1%</span>
            </div>
            <div className="w-px h-4 bg-gray-800"></div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">TPS</span>
              <span className="text-green-400">2,847</span>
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
              </div>
            )}

            {/* VIEW: SMART MONEY FLOWS */}
            {activeSection === 'SMART' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Module Header */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white font-light flex items-center gap-2">
                    <Wallet size={18} className="text-green-400" />
                    LIVE WHALE TRACKER
                  </h2>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-[#0f0f0f] border border-gray-800 text-xs font-mono text-gray-400 hover:text-white rounded flex items-center gap-2">
                      <Filter size={12} /> FILTER
                    </button>
                    <button className="px-3 py-1 bg-[#0f0f0f] border border-gray-800 text-xs font-mono text-gray-400 hover:text-white rounded">
                      EXPORT CSV
                    </button>
                  </div>
                </div>

                {/* Data Table */}
                <div className="border border-gray-800 rounded-lg overflow-hidden bg-[#0a0a0a]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#111] border-b border-gray-800 text-gray-500 text-xs font-mono uppercase">
                        <th className="p-3">Time</th>
                        <th className="p-3">Wallet</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Token</th>
                        <th className="p-3 text-right">Value (USD)</th>
                        <th className="p-3">Impact</th>
                        <th className="p-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono text-xs">
                      {whaleData.map((row, idx) => (
                        <tr key={idx} className="border-b border-gray-800/50 hover:bg-gray-900 transition-colors">
                          <td className="p-3 text-gray-400">{row.time}</td>
                          <td className="p-3 text-blue-400 cursor-pointer hover:underline flex items-center gap-1">
                            {row.wallet} <ExternalLink size={10} />
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] border ${
                              row.type === 'BUY' 
                                ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                                : 'bg-red-500/10 border-red-500/20 text-red-400'
                            }`}>
                              {row.type}
                            </span>
                          </td>
                          <td className="p-3 text-white font-bold">{row.token}</td>
                          <td className="p-3 text-right text-gray-300">{row.amount}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-1">
                              <div className={`w-1.5 h-1.5 rounded-full ${
                                row.impact === 'CRITICAL' ? 'bg-purple-500 animate-pulse' : 
                                row.impact === 'HIGH' ? 'bg-red-500' : 'bg-gray-600'
                              }`}></div>
                              <span className={row.impact === 'CRITICAL' ? 'text-purple-400' : 'text-gray-500'}>
                                {row.impact}
                              </span>
                            </div>
                          </td>
                          <td className="p-3 text-gray-500 hover:text-white cursor-pointer">
                             <Copy size={14} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="p-2 text-center text-[10px] text-gray-600 font-mono bg-[#0c0c0c]">
                    Monitoring 15,402 labeled smart money wallets
                  </div>
                </div>
              </div>
            )}

            {/* LOCKED MODULES */}
            {activeSection !== 'MACRO' && activeSection !== 'SMART' && (
              <div className="h-64 flex flex-col items-center justify-center border border-dashed border-gray-800 rounded-lg text-gray-600 font-mono text-sm bg-[#0a0a0a]">
                <Lock size={32} className="mb-3 opacity-20" />
                <span>MODULE LOCKED // REQUIRES TIER 2 ACCESS</span>
                <span className="text-xs mt-2 text-gray-700">Connect wallet to verify holdings</span>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
};

export default PrimusQuantTerminal;
