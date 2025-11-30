import React, { useState } from 'react';
import { Layers, Droplets, ArrowLeftRight, Zap, AlertTriangle, ShieldAlert, Crosshair, TrendingUp } from 'lucide-react';

const LiquidityAnalyzerModule = () => {
  const [simulateSize, setSimulateSize] = useState(100000); // Default $100k simulation

  // Mock Microstructure Data
  const metrics = {
    spread: '0.04%',
    spreadRating: 'TIGHT', // TIGHT, WIDE, GAP
    imbalance: '+12% (BIDS)', // Buy side pressure
    ghostLiquidity: '$4.2M', // Detected spoofing
    toxicFlow: 'HIGH', // HFT Activity
    slippage: {
      buy: '0.12%',
      sell: '0.08%'
    }
  };

  // Mock Orderbook Data (Asks = Red/Sell, Bids = Green/Buy)
  const asks = [
    { price: 185.55, size: 450, total: 450, type: 'Retail' },
    { price: 185.50, size: 1200, total: 1650, type: 'HFT' },
    { price: 185.45, size: 5000, total: 6650, type: 'Market Maker' },
    { price: 185.40, size: 850, total: 7500, type: 'Retail' },
    { price: 185.35, size: 150, total: 7650, type: 'Retail' },
  ].reverse();

  const bids = [
    { price: 185.20, size: 5500, total: 5500, type: 'Market Maker' },
    { price: 185.15, size: 240, total: 5740, type: 'Retail' },
    { price: 185.10, size: 15000, total: 20740, type: 'Whale Wall', warning: true }, // Large wall
    { price: 185.05, size: 1200, total: 21940, type: 'HFT' },
    { price: 185.00, size: 3000, total: 24940, type: 'Inst. Buy' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <Layers size={18} className="text-green-400" />
            MARKET MICROSTRUCTURE ANALYZER
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            CLOB AGGREGATION // SPOOFING DETECTION ACTIVE
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-red-900/20 border border-red-500/30 rounded text-red-400 text-xs font-mono animate-pulse">
          <Zap size={12} /> HFT TOXICITY: HIGH
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT: EXECUTION SIMULATOR */}
        <div className="col-span-1 space-y-4">
          
          {/* Main Stats Card */}
          <div className="bg-[#0f0f0f] border border-gray-800 p-4 rounded-lg">
            <div className="text-xs text-gray-500 font-mono uppercase mb-2">Bid-Ask Spread</div>
            <div className="text-2xl text-white font-mono font-bold flex items-center gap-2">
              {metrics.spread} 
              <span className="text-[10px] px-1.5 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded">
                {metrics.spreadRating}
              </span>
            </div>
            <div className="mt-4 text-xs text-gray-500 font-mono uppercase mb-2">Book Imbalance</div>
            <div className="text-sm text-green-400 font-mono border-l-2 border-green-500 pl-2">
              {metrics.imbalance}
            </div>
          </div>

          {/* Slippage Calculator */}
          <div className="bg-[#0f0f0f] border border-gray-800 p-4 rounded-lg relative overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs text-gray-400 font-mono flex items-center gap-2">
                <Crosshair size={12} /> EXECUTION SIMULATOR
              </span>
            </div>
            
            <input 
              type="range" 
              min="10000" 
              max="1000000" 
              step="10000" 
              value={simulateSize}
              onChange={(e) => setSimulateSize(Number(e.target.value))}
              className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer mb-4 accent-green-500"
            />
            
            <div className="flex justify-between items-end">
              <div>
                <div className="text-[10px] text-gray-500 font-mono">ORDER SIZE</div>
                <div className="text-lg text-white font-mono">${simulateSize.toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-gray-500 font-mono">EST. SLIPPAGE</div>
                <div className={`text-lg font-mono font-bold ${simulateSize > 500000 ? 'text-red-500' : 'text-yellow-500'}`}>
                  {simulateSize > 500000 ? '-0.85%' : simulateSize > 100000 ? '-0.12%' : '-0.01%'}
                </div>
              </div>
            </div>
          </div>

          {/* Spoofing Alert */}
          <div className="p-3 bg-yellow-900/10 border border-yellow-500/20 rounded flex items-start gap-3">
            <ShieldAlert size={16} className="text-yellow-500 mt-0.5" />
            <div>
              <div className="text-xs text-yellow-500 font-bold font-mono">SPOOFING DETECTED</div>
              <p className="text-[10px] text-gray-400 font-mono mt-1">
                $4.2M in "Ghost Orders" identified near $186.00 range. Likely removed before execution.
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT: DEPTH VISUALIZER */}
        <div className="col-span-1 lg:col-span-2 bg-[#0a0a0a] border border-gray-800 rounded-lg p-4 font-mono text-xs">
          <div className="flex justify-between text-gray-500 mb-2 px-2 text-[10px] uppercase">
            <span>Market Depth</span>
            <span>Aggregated (Binance + Coinbase + Raydium)</span>
          </div>

          {/* ASKS (Sellers) */}
          <div className="flex flex-col-reverse gap-1 mb-1">
            {asks.map((ask, i) => (
              <div key={i} className="flex items-center relative h-6 group cursor-crosshair hover:bg-gray-900">
                <div className="w-16 text-right text-red-400 mr-4 z-10">{ask.price.toFixed(2)}</div>
                <div className="w-16 text-right text-gray-400 mr-4 z-10">{ask.size.toLocaleString()}</div>
                <div className="text-gray-600 z-10 text-[10px]">{ask.type}</div>
                {/* Visual Bar */}
                <div 
                  className="absolute right-0 top-0 bottom-0 bg-red-900/30 border-l border-red-500/50 transition-all" 
                  style={{ width: `${(ask.size / 15000) * 100}%` }}
                />
              </div>
            ))}
          </div>

          {/* SPREAD INDICATOR */}
          <div className="py-2 flex justify-center items-center gap-2 border-y border-gray-800 my-1 bg-[#111]">
            <span className="text-gray-500">SPREAD</span>
            <span className="text-white font-bold">185.20</span>
            <ArrowLeftRight size={12} className="text-gray-600" />
          </div>

          {/* BIDS (Buyers) */}
          <div className="flex flex-col gap-1 mt-1">
            {bids.map((bid, i) => (
              <div key={i} className="flex items-center relative h-6 group cursor-crosshair hover:bg-gray-900">
                <div className="w-16 text-right text-green-400 mr-4 z-10">{bid.price.toFixed(2)}</div>
                <div className="w-16 text-right text-gray-400 mr-4 z-10">{bid.size.toLocaleString()}</div>
                <div className="z-10 text-[10px] flex items-center gap-2">
                  <span className={bid.warning ? 'text-yellow-500 font-bold' : 'text-gray-600'}>{bid.type}</span>
                  {bid.warning && <AlertTriangle size={10} className="text-yellow-500" />}
                </div>
                {/* Visual Bar */}
                <div 
                  className={`absolute right-0 top-0 bottom-0 transition-all border-l ${bid.warning ? 'bg-yellow-500/20 border-yellow-500' : 'bg-green-900/30 border-green-500/50'}`}
                  style={{ width: `${(bid.size / 15000) * 100}%` }}
                />
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default LiquidityAnalyzerModule;