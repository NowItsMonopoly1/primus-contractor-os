'use client';
import React, { useState } from 'react';
import { Activity, Wallet, ShieldAlert } from 'lucide-react';
import LiquidityAnalyzerModule from './LiquidityAnalyzerModule';
import WhaleTrackerModule from './WhaleTrackerModule'; // Ensure this matches your filename
import RiskMetricsModule from './RiskMetricsModule';

const IntelligenceSidebar = () => {
  const [activeTab, setActiveTab] = useState<'DEPTH' | 'FLOW' | 'RISK'>('DEPTH');

  return (
    <div className="h-full flex flex-col bg-[#0a0a0a] border border-gray-800 rounded-sm overflow-hidden">
      
      {/* 1. MINI TABS (Bloomberg Style) */}
      <div className="flex border-b border-gray-800 bg-[#080808] shrink-0">
        <button
          onClick={() => setActiveTab('DEPTH')}
          className={`flex-1 py-2 flex justify-center items-center gap-2 text-[10px] font-mono font-bold transition-all ${
            activeTab === 'DEPTH' ? 'bg-[#111] text-white border-b-2 border-green-500 shadow-inner' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <Activity size={10} /> DEPTH
        </button>
        <button
          onClick={() => setActiveTab('FLOW')}
          className={`flex-1 py-2 flex justify-center items-center gap-2 text-[10px] font-mono font-bold transition-all ${
            activeTab === 'FLOW' ? 'bg-[#111] text-white border-b-2 border-blue-500 shadow-inner' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <Wallet size={10} /> FLOW
        </button>
        <button
          onClick={() => setActiveTab('RISK')}
          className={`flex-1 py-2 flex justify-center items-center gap-2 text-[10px] font-mono font-bold transition-all ${
            activeTab === 'RISK' ? 'bg-[#111] text-white border-b-2 border-red-500 shadow-inner' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <ShieldAlert size={10} /> RISK
        </button>
      </div>

      {/* 2. THE DECK (Content) */}
      <div className="flex-1 relative overflow-hidden bg-[#050505]">
        
        {/* We use absolute positioning + opacity to keep components mounted (Live Data) but hidden */}
        
        {/* ORDERBOOK */}
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeTab === 'DEPTH' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
           {/* Slight scale down to fit the narrow sidebar perfectly */}
           <div className="h-full w-full overflow-hidden">
             <LiquidityAnalyzerModule />
           </div>
        </div>
        
        {/* SMART MONEY */}
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeTab === 'FLOW' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
           <div className="h-full w-full overflow-hidden">
              {/* Force compact mode via CSS masking if needed, or just let it scroll */}
              <WhaleTrackerModule /> 
           </div>
        </div>

        {/* SYSTEM RISK */}
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeTab === 'RISK' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
           <div className="h-full w-full overflow-hidden p-2">
             <RiskMetricsModule />
           </div>
        </div>

      </div>
    </div>
  );
};

export default IntelligenceSidebar;