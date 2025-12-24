'use client';
import React, { useState } from 'react';
import PrimusQuantTerminal from '../components/PrimusQuantTerminal';
import ManifestoLoader from '../components/ManifestoLoader';
import LegalModal from '../components/LegalModal'; // <--- IMPORT
import { Zap } from 'lucide-react';
import Link from 'next/link';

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

        {/* PRICING SECTION */}
        <div className="max-w-4xl mx-auto px-6 py-12 bg-[#050505]">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-mono font-bold text-gray-100 mb-2">
              Simple Pricing for Smarter Trading
            </h2>
            <p className="text-sm text-gray-400">
              Solana traders who want faster, clearer entry/exit decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* STARTER */}
            <div className="border border-gray-800 rounded-lg p-6 bg-[#0a0a0a] hover:border-gray-700 transition-colors">
              <h3 className="font-mono font-bold text-gray-100 text-lg mb-1">Starter</h3>
              <p className="text-3xl font-bold text-green-500 mb-4">
                $19<span className="text-sm text-gray-500">/mo</span>
              </p>
              <ul className="space-y-2 text-sm text-gray-400 mb-6">
                <li>✓ Live trending metrics</li>
                <li>✓ Hunter Split Screen</li>
                <li>✓ 3 signals per day</li>
                <li>✓ Email-only support</li>
              </ul>
              <Link href="/signup?plan=starter" className="block w-full py-2 bg-gray-800 hover:bg-gray-700 text-gray-100 font-mono font-bold rounded transition-colors text-center">
                Start Free Trial
              </Link>
            </div>

            {/* PRO */}
            <div className="border border-green-900/50 rounded-lg p-6 bg-[#0a0a0a] hover:border-green-500/50 transition-colors">
              <h3 className="font-mono font-bold text-gray-100 text-lg mb-1">Pro</h3>
              <p className="text-3xl font-bold text-green-500 mb-4">
                $49<span className="text-sm text-gray-500">/mo</span>
              </p>
              <ul className="space-y-2 text-sm text-gray-400 mb-6">
                <li>✓ Unlimited agent requests</li>
                <li>✓ Advanced entry/exit signals</li>
                <li>✓ Private Discord support</li>
                <li className="text-gray-500">⏳ Coming: automated alerts</li>
              </ul>
              <Link href="/signup?plan=pro" className="block w-full py-2 bg-green-600 hover:bg-green-500 text-black font-mono font-bold rounded transition-colors text-center">
                Start Free Trial
              </Link>
            </div>
          </div>

          <p className="text-center text-xs text-gray-600 mt-6">
            No credit card required. Cancel anytime.
          </p>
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