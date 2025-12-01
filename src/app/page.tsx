'use client';
import React, { useState } from 'react';
import PrimusQuantTerminal from '../components/PrimusQuantTerminal';
import ManifestoLoader from '../components/ManifestoLoader';
import LegalModal from '../components/LegalModal'; // <--- IMPORT
import { Zap } from 'lucide-react';

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);
  const [fade, setFade] = useState(false);
  const [showTrade, setShowTrade] = useState(false);

  return (
    <main className="bg-[#050505] min-h-screen relative overflow-hidden flex flex-col">

      {/* 1. LEGAL LAYER (Highest Z-Index) */}
      <LegalModal />

      {/* 2. APP LAYER */}
      <div className={`transition-opacity duration-1000 flex flex-col h-full ${fade ? 'opacity-100' : 'opacity-0'}`}>

        <div className="flex-1">
          <PrimusQuantTerminal />
        </div>

        <button
          onClick={() => setShowTrade(true)}
          className="fixed bottom-8 right-8 z-[100] bg-green-600 hover:bg-green-500 text-black font-bold py-4 px-6 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] flex items-center gap-2 transition-all hover:scale-105 group"
        >
          <Zap size={20} className="fill-black group-hover:scale-110 transition-transform"/>
          <span>QUICK TRADE</span>
        </button>

      </div>

      {/* 3. LOADER LAYER */}
      {showLoader && (
        <div className={`absolute inset-0 z-[9999] transition-opacity duration-1000 ${fade ? 'opacity-0' : 'opacity-100'}`}>
           <ManifestoLoader onComplete={() => {
             setFade(true);
             setTimeout(() => setShowLoader(false), 1000);
           }} />
        </div>
      )}
    </main>
  );
}