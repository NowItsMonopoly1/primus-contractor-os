import React from 'react';
import { ShieldAlert, Flame, Skull, Lock, Activity } from 'lucide-react';
import { useRiskData } from '../hooks/useRiskData'; // Import Hook

const RiskMetricsModule = () => {
  const { data, loading } = useRiskData();

  // Fallback Mock if loading (prevents layout shift)
  const protocols = data ? [
    { name: 'Solend (Main)', health: 100 - parseFloat(data.solend.utilization), risk: data.solend.risk, util: data.solend.utilization + '%' },
    { name: 'Kamino Lend', health: 100 - parseFloat(data.kamino.utilization), risk: data.kamino.risk, util: data.kamino.utilization + '%' },
  ] : [];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <ShieldAlert size={18} className="text-green-400" />
            SYSTEMIC RISK MONITOR
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            LENDING PROTOCOL SOLVENCY // REAL-TIME UTILIZATION
          </p>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1 border rounded text-xs font-mono ${
          data?.system_risk.includes('CRITICAL') ? 'bg-red-900/20 border-red-500 text-red-500 animate-pulse' : 'bg-gray-900 border-gray-800 text-gray-400'
        }`}>
           <Activity size={12} />
           <span>SYSTEM STATUS:</span>
           <span className="text-white font-bold">{loading ? 'SCANNING...' : data?.system_risk}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT: SOLVENCY GAUGE */}
        <div className="col-span-1 lg:col-span-2 space-y-4">
          <div className="bg-[#0f0f0f] border border-gray-800 rounded-lg p-6 flex flex-col items-center justify-center text-center h-64">
             {loading ? (
               <div className="text-gray-500 font-mono text-xs animate-pulse">ESTABLISHING CONNECTION TO SOLEND...</div>
             ) : (
               <>
                 <div className="text-xs text-gray-400 font-mono uppercase mb-4">Solend Main Pool Utilization</div>

                 {/* The Big Number */}
                 <div className="text-6xl font-bold text-white font-mono mb-2">
                   {data.solend.utilization}%
                 </div>

                 <div className={`text-xs px-2 py-1 rounded border ${
                   parseFloat(data.solend.utilization) > 85 ? 'text-red-500 border-red-500 bg-red-900/10' : 'text-green-500 border-green-500 bg-green-900/10'
                 }`}>
                   {parseFloat(data.solend.utilization) > 85 ? 'SUPPLY SQUEEZE DETECTED' : 'HEALTHY LIQUIDITY'}
                 </div>

                 <div className="mt-6 w-full max-w-md h-2 bg-gray-800 rounded-full overflow-hidden">
                   <div
                     className={`h-full transition-all duration-1000 ${parseFloat(data.solend.utilization) > 80 ? 'bg-red-500' : 'bg-green-500'}`}
                     style={{ width: `${data.solend.utilization}%` }}
                   />
                 </div>
               </>
             )}
          </div>
        </div>

        {/* RIGHT: PROTOCOL LIST */}
        <div className="col-span-1 bg-[#0a0a0a] border border-gray-800 rounded-lg p-4">
          <h3 className="text-xs text-gray-400 font-mono mb-4 flex items-center gap-2">
            <Lock size={12} /> LENDING MARKETS
          </h3>

          <div className="space-y-4">
            {loading ? [1,2].map(i => <div key={i} className="h-16 bg-gray-900 animate-pulse rounded"/>) : protocols.map((proto, i) => (
              <div key={i} className="p-3 bg-[#111] border border-gray-800 rounded hover:border-gray-600 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-white font-mono">{proto.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                    proto.risk === 'LOW' ? 'bg-green-900/20 border-green-500/30 text-green-400' : 'bg-yellow-900/20 border-yellow-500/30 text-yellow-400'
                  }`}>
                    RISK: {proto.risk}
                  </span>
                </div>

                <div className="flex justify-between text-[10px] font-mono text-gray-500">
                  <span>UTILIZATION</span>
                  <span className="text-white">{proto.util}</span>
                </div>

                {/* Health Bar */}
                <div className="mt-2 h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${proto.health > 50 ? 'bg-green-500' : 'bg-red-500'}`}
                    style={{ width: `${proto.health}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-blue-900/10 border border-blue-500/20 rounded text-[10px] text-blue-400 font-mono">
            <Flame size={12} className="inline mr-1" />
            LIVE DATA: Connected to Solend V1 Contract State.
          </div>

        </div>

      </div>
    </div>
  );
};

export default RiskMetricsModule;