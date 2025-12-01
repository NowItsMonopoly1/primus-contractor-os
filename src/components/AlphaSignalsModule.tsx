import React from 'react';
import { Brain, Zap, TrendingUp, Activity, BarChart2, GitBranch, Lock, Crosshair, Cpu } from 'lucide-react';
import { useMarketRegime } from '../hooks/useQuantData';

const AlphaSignalsModule = () => {
  const regimeData = useMarketRegime();
  // Mock Active Strategies
  const strategies = [
    { name: 'Primus Momentum v4', type: 'TREND', signal: 'LONG', confidence: 94, sharpe: 3.2, pnl: '+14.2%', regime: 'OPTIMAL' },
    { name: 'Mean Reversion Delta', type: 'STAT-ARB', signal: 'WAIT', confidence: 45, sharpe: 1.8, pnl: '+4.5%', regime: 'POOR' },
    { name: 'Funding Arb Sniper', type: 'NEUTRAL', signal: 'EXECUTE', confidence: 99, sharpe: 4.5, pnl: '+0.8%', regime: 'OPTIMAL' },
  ];

  // Mock AI Insights
  const aiSignals = [
    { source: 'Social Sentiment', score: '8.5/10', sentiment: 'BULLISH', summary: 'High engagement on "SOL Breakout" keywords. Whale accumulation detected on Twitter/X.' },
    { source: 'News Sentiment', score: '6.2/10', sentiment: 'NEUTRAL', summary: 'Macro headwinds from Fed comments balancing out tech upgrades.' },
    { source: 'On-Chain Anomalies', score: '9.1/10', sentiment: 'EXTREME BULL', summary: 'Unusual stablecoin inflow ($400M) to CEXs in last hour.' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <Zap size={18} className="text-yellow-400" />
            ALPHA SIGNALS (INSTITUTIONAL)
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            MULTI-STRATEGY ENGINE // AI NARRATIVE ANALYSIS
          </p>
        </div>
        {/* DYNAMIC REGIME INDICATOR */}
        <div className={`flex items-center gap-2 px-3 py-1 border rounded text-xs font-mono transition-colors duration-500 ${
           regimeData.score >= 50 
             ? 'bg-green-900/10 border-green-500/30 text-green-400' 
             : 'bg-red-900/10 border-red-500/30 text-red-400'
        }`}>
           <Cpu size={12} /> 
           <span className="opacity-70">REGIME:</span>
           <span className="font-bold uppercase">{regimeData.label} ({regimeData.score})</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT: ACTIVE ALGO DASHBOARD */}
        <div className="col-span-1 lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs text-gray-400 font-mono uppercase">Live Algorithms</span>
            <span className="text-[9px] text-green-400 font-mono flex items-center gap-1">
              <Activity size={10} /> SYSTEM ACTIVE
            </span>
          </div>

          <div className="grid gap-3">
            {strategies.map((strat, i) => (
              <div key={i} className="bg-[#0f0f0f] border border-gray-800 p-4 rounded-lg flex flex-col md:flex-row items-center justify-between hover:border-yellow-500/30 transition-all group">
                
                {/* Strat Info */}
                <div className="flex items-start gap-4 mb-4 md:mb-0 w-full md:w-auto">
                  <div className={`p-3 rounded bg-[#111] border border-gray-700 ${strat.signal === 'LONG' || strat.signal === 'EXECUTE' ? 'text-green-400' : 'text-gray-500'}`}>
                    {strat.type === 'TREND' ? <TrendingUp size={20} /> : strat.type === 'STAT-ARB' ? <BarChart2 size={20} /> : <Crosshair size={20} />}
                  </div>
                  <div>
                    <div className="text-sm text-white font-bold font-mono">{strat.name}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[9px] bg-gray-800 px-1.5 py-0.5 rounded text-gray-400 border border-gray-700">{strat.type}</span>
                      <span className="text-[9px] text-gray-500">SHARPE: <span className="text-white">{strat.sharpe}</span></span>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                   <div className="text-center">
                     <div className="text-[9px] text-gray-500 font-mono">24H PNL</div>
                     <div className="text-sm text-green-400 font-mono font-bold">{strat.pnl}</div>
                   </div>
                   
                   <div className="text-center">
                     <div className="text-[9px] text-gray-500 font-mono">CONFIDENCE</div>
                     <div className={`text-sm font-mono font-bold ${strat.confidence > 80 ? 'text-green-400' : 'text-yellow-500'}`}>
                       {strat.confidence}%
                     </div>
                   </div>

                   <button className={`px-4 py-2 rounded text-xs font-bold font-mono border transition-all ${
                     strat.signal === 'LONG' || strat.signal === 'EXECUTE'
                       ? 'bg-green-500 text-black border-green-500 hover:bg-green-400 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                       : 'bg-transparent text-gray-500 border-gray-700 cursor-not-allowed'
                   }`}>
                     {strat.signal}
                   </button>
                </div>

              </div>
            ))}
          </div>

          {/* Backtest Visual Placeholder */}
          <div className="mt-4 p-4 bg-[#0a0a0a] border border-gray-800 rounded-lg flex items-center justify-center h-32 text-gray-600 font-mono text-xs border-dashed">
             <GitBranch size={16} className="mr-2" />
             CUMULATIVE PNL CURVE VISUALIZATION (YTD: +142%)
          </div>
        </div>

        {/* RIGHT: AI NARRATIVE ENGINE */}
        <div className="col-span-1 bg-[#0f0f0f] border border-gray-800 rounded-lg p-4 relative overflow-hidden">
          {/* Subtle Gradient Background */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 blur-[50px] rounded-full"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 text-xs text-yellow-500 font-mono font-bold uppercase tracking-wide">
              <Brain size={14} /> AI Narrative Sentry
            </div>

            <div className="space-y-4">
              {aiSignals.map((signal, i) => (
                <div key={i} className="pb-4 border-b border-gray-800 last:border-0">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] text-gray-400 font-mono">{signal.source}</span>
                    <span className={`text-[9px] font-bold ${signal.sentiment.includes('BULL') ? 'text-green-400' : 'text-gray-400'}`}>
                      {signal.sentiment} ({signal.score})
                    </span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-mono">
                    "{signal.summary}"
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-800">
               <button className="w-full py-2 bg-[#1a1a1a] border border-yellow-500/30 text-yellow-500 hover:text-white hover:border-yellow-500 transition-colors rounded text-xs font-mono flex items-center justify-center gap-2">
                 <Lock size={10} /> UNLOCK DEEP RESEARCH
               </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AlphaSignalsModule;