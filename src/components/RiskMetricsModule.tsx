import React from 'react';
import { ShieldAlert, Activity, Flame, Skull, AlertTriangle, TrendingDown, Gauge, Lock } from 'lucide-react';

const RiskMetricsModule = () => {
  // Mock Data for Leverage Cascades
  const liquidationLevels = [
    { price: 184.50, volume: '$12.5M', leverage: '50x', danger: 'EXTREME' },
    { price: 182.10, volume: '$45.2M', leverage: '20x', danger: 'CRITICAL' },
    { price: 178.00, volume: '$120M', leverage: '10x', danger: 'HIGH' },
    { price: 165.50, volume: '$350M', leverage: '5x', danger: 'MED' },
  ];

  // Mock Protocol Health
  const protocols = [
    { name: 'Kamino Lend', health: 98, risk: 'LOW', tvl: '$1.2B', utilization: '45%' },
    { name: 'MarginFi', health: 92, risk: 'LOW', tvl: '$850M', utilization: '62%' },
    { name: 'Drift Perp', health: 88, risk: 'MED', tvl: '$420M', utilization: '88%' }, // High utilization = Risk
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <ShieldAlert size={18} className="text-green-400" />
            SYSTEMIC RISK & LIQUIDATIONS
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            GLOBAL MARGIN MONITOR // INSOLVENCY DETECTION
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-gray-900 border border-gray-800 rounded text-xs font-mono">
           <Gauge size={12} className="text-purple-400" /> IMPLIED VOLATILITY: <span className="text-purple-400 font-bold">65% (HIGH)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT: LIQUIDATION HEATMAP */}
        <div className="col-span-1 lg:col-span-2 space-y-4">
          <div className="bg-[#0f0f0f] border border-gray-800 rounded-lg p-4">
             <div className="flex justify-between items-center mb-4">
               <h3 className="text-xs text-gray-400 font-mono flex items-center gap-2">
                 <Flame size={12} className="text-orange-500" /> LONG LIQUIDATION CASCADES
               </h3>
               <span className="text-[9px] bg-orange-900/20 text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded">
                 PREDICTED CRASH ZONES
               </span>
             </div>

             {/* Visualization of Levels */}
             <div className="space-y-3">
               {liquidationLevels.map((lvl, i) => (
                 <div key={i} className="relative group">
                   <div className="flex justify-between text-[10px] font-mono text-gray-500 mb-1 z-10 relative">
                     <span>SOL @ <span className="text-white font-bold">${lvl.price.toFixed(2)}</span></span>
                     <span className={lvl.danger === 'EXTREME' ? 'text-red-500 animate-pulse font-bold' : 'text-orange-400'}>
                        {lvl.danger} RISK ({lvl.leverage})
                     </span>
                   </div>
                   
                   {/* The Heat Bar */}
                   <div className="w-full bg-gray-800 h-6 rounded overflow-hidden relative border border-gray-700/50">
                     <div 
                       className={`h-full absolute left-0 transition-all duration-1000 ${
                         lvl.danger === 'EXTREME' ? 'bg-gradient-to-r from-red-900 via-red-600 to-orange-600' :
                         lvl.danger === 'CRITICAL' ? 'bg-gradient-to-r from-orange-900 via-orange-600 to-yellow-600' :
                         'bg-gray-600'
                       }`}
                       style={{ width: lvl.danger === 'EXTREME' ? '90%' : lvl.danger === 'CRITICAL' ? '75%' : lvl.danger === 'HIGH' ? '50%' : '25%' }}
                     ></div>
                     
                     {/* Text overlay on bar */}
                     <div className="absolute inset-0 flex items-center justify-end px-3 text-[10px] font-bold text-white shadow-black drop-shadow-md">
                        POTENTIAL LIQ: {lvl.volume}
                     </div>
                   </div>
                 </div>
               ))}
             </div>

             <div className="mt-4 p-3 bg-[#1a1a1a] border border-gray-800 rounded flex gap-3 items-start">
               <Skull size={16} className="text-red-500 mt-0.5" />
               <div>
                 <div className="text-xs text-red-400 font-bold font-mono">CASCADING FAILURE WARNING</div>
                 <p className="text-[10px] text-gray-500 font-mono mt-1 leading-relaxed">
                   High concentration of 50x longs detected at <span className="text-white">$184.50</span>. 
                   A wick to this level triggers <span className="text-white">$12.5M</span> in forced selling, likely pushing price to <span className="text-white">$182.10</span> instantly.
                 </p>
               </div>
             </div>
          </div>
        </div>

        {/* RIGHT: PROTOCOL HEALTH MONITOR */}
        <div className="col-span-1 bg-[#0a0a0a] border border-gray-800 rounded-lg p-4">
          <h3 className="text-xs text-gray-400 font-mono mb-4 flex items-center gap-2">
            <Lock size={12} /> LENDING PROTOCOL HEALTH
          </h3>

          <div className="space-y-4">
            {protocols.map((proto, i) => (
              <div key={i} className="p-3 bg-[#111] border border-gray-800 rounded hover:border-gray-600 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-white font-mono">{proto.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                    proto.risk === 'LOW' ? 'bg-green-900/20 border-green-500/30 text-green-400' : 'bg-yellow-900/20 border-yellow-500/30 text-yellow-400'
                  }`}>
                    RISK: {proto.risk}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-500">
                  <div>TVL: <span className="text-gray-300">{proto.tvl}</span></div>
                  <div>UTIL: <span className={parseInt(proto.utilization) > 80 ? 'text-yellow-500' : 'text-gray-300'}>{proto.utilization}</span></div>
                </div>

                {/* Health Bar */}
                <div className="mt-2 h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${proto.health > 90 ? 'bg-green-500' : 'bg-yellow-500'}`} 
                    style={{ width: `${proto.health}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-800">
            <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 mb-1">
              <span>SOLANA NETWORK STABILITY</span>
              <span className="text-green-400">OPERATIONAL</span>
            </div>
            <div className="flex gap-0.5 mt-1">
              {[...Array(20)].map((_, i) => (
                <div key={i} className={`h-2 flex-1 rounded-sm ${i > 18 ? 'bg-green-500 animate-pulse' : 'bg-green-900/50'}`} />
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RiskMetricsModule;