import React, { useState } from 'react';
import { Percent, Clock, ArrowRightLeft, TrendingUp, DollarSign, BarChart3, Globe, Zap } from 'lucide-react';
import { useFundingRates } from '../hooks/useQuantData';

const FundingBasisModule = () => {
  const [capital, setCapital] = useState(50000);

  // Live Funding Rates
  const { driftApr, loading } = useFundingRates();

  // Cross-Venue Opportunities
  const venues = [
    { 
      name: 'Drift Protocol', 
      type: 'DEX', 
      fundingRate: 'VAR', 
      predicted: '...', 
      apr: loading ? 'Syncing...' : driftApr, // <--- LIVE DATA
      basis: '+0.15%', 
      status: 'OPPORTUNITY' 
    },
    { name: 'Hyperliquid', type: 'DEX', fundingRate: '0.012%', predicted: '0.012%', apr: '12.4%', basis: '+0.08%', status: 'NEUTRAL' },
    { name: 'Binance', type: 'CEX', fundingRate: '0.008%', predicted: '0.005%', apr: '8.2%', basis: '-0.02%', status: 'NEGATIVE' }, // Negative means shorts pay longs
    { name: 'Bybit', type: 'CEX', fundingRate: '0.015%', predicted: '0.014%', apr: '15.9%', basis: '+0.11%', status: 'NEUTRAL' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <ArrowRightLeft size={18} className="text-green-400" />
            FUNDING & BASIS ARBITRAGE
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            DELTA-NEUTRAL YIELD SCANNER // CROSS-VENUE AGGREGATION
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 bg-[#111] border border-gray-800 rounded text-xs font-mono">
           <Clock size={12} className="text-blue-400" /> 
           <span className="text-gray-400">NEXT PAYOUT:</span>
           <span className="text-white font-bold">00:42:15</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT: ARBITRAGE SCANNER TABLE */}
        <div className="col-span-1 lg:col-span-2 bg-[#0a0a0a] border border-gray-800 rounded-lg overflow-hidden">
          <div className="p-4 border-b border-gray-800 flex justify-between items-center">
             <h3 className="text-xs text-gray-400 font-mono flex items-center gap-2">
               <Globe size={12} /> GLOBAL RATE MONITOR
             </h3>
             <span className="text-[9px] bg-green-900/20 text-green-400 border border-green-500/20 px-2 py-0.5 rounded animate-pulse">
               DRIFT PROTOCOL YIELD SPIKE DETECTED
             </span>
          </div>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#111] text-gray-500 text-[10px] font-mono uppercase">
                <th className="p-3">Venue</th>
                <th className="p-3 text-right">Current Rate (1h)</th>
                <th className="p-3 text-right">Predicted (Next)</th>
                <th className="p-3 text-right">Ann. Yield (APR)</th>
                <th className="p-3 text-right">Basis Spread</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="font-mono text-xs">
              {venues.map((v, i) => (
                <tr key={i} className={`border-b border-gray-800/50 hover:bg-[#111] transition-colors ${v.status === 'OPPORTUNITY' ? 'bg-green-900/10' : ''}`}>
                  <td className="p-3 flex flex-col">
                    <span className="text-white font-bold">{v.name}</span>
                    <span className="text-[9px] text-gray-500">{v.type}</span>
                  </td>
                  <td className="p-3 text-right text-gray-300">{v.fundingRate}</td>
                  <td className="p-3 text-right text-blue-400">{v.predicted}</td>
                  <td className={`p-3 text-right font-bold ${v.status === 'OPPORTUNITY' ? 'text-green-400' : 'text-gray-400'}`}>
                    {v.apr}
                  </td>
                  <td className="p-3 text-right text-gray-400">{v.basis}</td>
                  <td className="p-3 text-center">
                    {v.status === 'OPPORTUNITY' && (
                      <button className="px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/50 rounded text-[9px] hover:bg-green-500/30">
                        EXECUTE ARB
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-2 text-center text-[10px] text-gray-600 font-mono bg-[#0c0c0c]">
             Rates annualized based on 1h funding intervals (8hr for CEXs)
          </div>
        </div>

        {/* RIGHT: YIELD CALCULATOR */}
        <div className="col-span-1 space-y-4">
          
          {/* Calculator Card */}
          <div className="bg-[#0f0f0f] border border-gray-800 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-4 text-xs text-gray-400 font-mono uppercase">
               <DollarSign size={12} className="text-green-400" /> YIELD ESTIMATOR
            </div>
            
            <div className="mb-4">
              <label className="text-[10px] text-gray-500 font-mono block mb-2">DEPLOYABLE CAPITAL (USDC)</label>
              <input 
                type="number" 
                value={capital}
                onChange={(e) => setCapital(Number(e.target.value))}
                className="w-full bg-[#0a0a0a] border border-gray-700 text-white font-mono p-2 rounded focus:border-green-500 outline-none text-sm"
              />
            </div>

            <div className="space-y-2 pt-4 border-t border-gray-800">
               <div className="flex justify-between items-center">
                 <span className="text-[10px] text-gray-500 font-mono">BEST APR (DRIFT)</span>
                 <span className="text-sm text-green-400 font-mono">{driftApr}</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[10px] text-gray-500 font-mono">DAILY PAYOUT</span>
                 <span className="text-sm text-white font-mono">+${((capital * (parseFloat(driftApr) / 100)) / 365).toFixed(2)}</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[10px] text-gray-500 font-mono">MONTHLY PAYOUT</span>
                 <span className="text-sm text-white font-mono">+${((capital * (parseFloat(driftApr) / 100)) / 12).toFixed(2)}</span>
               </div>
            </div>

            <button className="w-full mt-4 py-2 bg-green-600 hover:bg-green-500 text-black font-bold font-mono text-xs rounded transition-colors flex justify-center items-center gap-2">
               <Zap size={12} /> DEPLOY VAULT
            </button>
          </div>

          {/* Historical Rate Viz */}
          <div className="bg-[#0f0f0f] border border-gray-800 p-4 rounded-lg h-32 flex flex-col justify-center items-center relative overflow-hidden">
             <BarChart3 size={32} className="text-gray-700 mb-2" />
             <span className="text-[10px] text-gray-500 font-mono">30D RATE HISTORY VISUALIZATION</span>
             
             {/* Simple CSS Bar Chart Mockup */}
             <div className="absolute bottom-0 left-0 right-0 h-12 flex items-end gap-1 px-4 opacity-30">
               {[...Array(30)].map((_, i) => (
                 <div key={i} className="flex-1 bg-green-500" style={{ height: `${Math.random() * 100}%` }}></div>
               ))}
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default FundingBasisModule;